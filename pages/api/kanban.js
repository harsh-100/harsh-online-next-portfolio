import { Client } from "@notionhq/client";
import { COLUMN_ORDER } from "@/utils/kanbanConstants";

const notion = new Client({ auth: process.env.NOTION_TOKEN });
const databaseId = process.env.NOTION_KANBAN_DATABASE_ID;

export default async function handler(req, res) {
  // PIN auth on every request
  const pin = req.headers["x-secret-pin"];
  if (pin !== process.env.MY_SECRET_PIN) {
    return res.status(401).json({ error: "Unauthorized", code: "INVALID_PIN" });
  }

  try {
    switch (req.method) {
      case "GET":
        return await getTasks(req, res);
      case "POST":
        return await createTask(req, res);
      case "PATCH":
        return await updateTask(req, res);
      case "PUT":
        return await changeStatus(req, res);
      case "DELETE":
        return await archiveTask(req, res);
      default:
        return res.status(405).json({ error: "Method not allowed", code: "METHOD_NOT_ALLOWED" });
    }
  } catch (error) {
    console.error("Kanban API error:", error);

    // Distinguish Notion API errors from other errors
    if (error?.code === "notionhq_client_response_error") {
      return res.status(502).json({
        error: "Failed to sync with Notion",
        code: "NOTION_ERROR",
        details: error.message,
      });
    }

    return res.status(500).json({ error: "Internal server error", code: "UNKNOWN" });
  }
}

// ─── GET: Fetch all tasks ────────────────────────────────────
async function getTasks(req, res) {
  const response = await fetch(
    `https://api.notion.com/v1/databases/${databaseId}/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sorts: [{ timestamp: "created_time", direction: "descending" }],
      }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    console.error("Notion query error:", err);
    return res.status(502).json({
      error: "Failed to fetch tasks from Notion",
      code: "NOTION_ERROR",
      details: err,
    });
  }

  const data = await response.json();

  const tasks = data.results
    .filter((page) => !page.archived)
    .map(mapPageToTask);

  return res.status(200).json({
    tasks,
    fetchedAt: Date.now(),
  });
}

// ─── POST: Create a new task ─────────────────────────────────
async function createTask(req, res) {
  const { title, description, status, priority } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title is required", code: "MISSING_TITLE" });
  }

  const validStatus = COLUMN_ORDER.includes(status) ? status : "Backlog";

  const properties = {
    Task: {
      title: [{ text: { content: title.trim() } }],
    },
    Status: {
      select: { name: validStatus },
    },
  };

  if (description && description.trim()) {
    properties.Description = {
      rich_text: [{ text: { content: description.trim() } }],
    };
  }

  if (priority && ["Low", "Medium", "High"].includes(priority)) {
    properties.Priority = {
      select: { name: priority },
    };
  }

  const response = await notion.pages.create({
    parent: { database_id: databaseId },
    properties,
  });

  return res.status(201).json(mapPageToTask(response));
}

// ─── PATCH: Update task title/description/priority ───────────
async function updateTask(req, res) {
  const { id, title, description, priority } = req.body;

  if (!id) {
    return res.status(400).json({ error: "Task ID is required", code: "MISSING_ID" });
  }

  const properties = {};

  if (title !== undefined) {
    if (!title.trim()) {
      return res.status(400).json({ error: "Title cannot be empty", code: "EMPTY_TITLE" });
    }
    properties.Task = {
      title: [{ text: { content: title.trim() } }],
    };
  }

  if (description !== undefined) {
    properties.Description = {
      rich_text: [{ text: { content: description.trim() } }],
    };
  }

  if (priority !== undefined) {
    if (!["Low", "Medium", "High"].includes(priority)) {
      return res.status(400).json({ error: "Invalid priority", code: "INVALID_PRIORITY" });
    }
    properties.Priority = {
      select: { name: priority },
    };
  }

  if (Object.keys(properties).length === 0) {
    return res.status(400).json({ error: "No fields to update", code: "NO_FIELDS" });
  }

  const response = await notion.pages.update({
    page_id: id,
    properties,
  });

  return res.status(200).json(mapPageToTask(response));
}

// ─── PUT: Change task status (drag & drop) ───────────────────
async function changeStatus(req, res) {
  const { id, status } = req.body;

  if (!id || !status) {
    return res.status(400).json({ error: "ID and status are required", code: "MISSING_FIELDS" });
  }

  if (!COLUMN_ORDER.includes(status)) {
    return res.status(400).json({ error: "Invalid status", code: "INVALID_STATUS" });
  }

  await notion.pages.update({
    page_id: id,
    properties: {
      Status: {
        select: { name: status },
      },
    },
  });

  return res.status(200).json({ id, status });
}

// ─── DELETE: Archive task in Notion ──────────────────────────
async function archiveTask(req, res) {
  const { id } = req.body;

  if (!id) {
    return res.status(400).json({ error: "Task ID is required", code: "MISSING_ID" });
  }

  await notion.pages.update({
    page_id: id,
    archived: true,
  });

  return res.status(200).json({ success: true, id });
}

// ─── Helper: Map Notion page to task object ──────────────────
function mapPageToTask(page) {
  // Title
  let title = "";
  const taskProp = page.properties?.Task;
  if (taskProp?.type === "title") {
    title = taskProp.title.map((t) => t.plain_text).join("");
  }

  // Description
  let description = "";
  const descProp = page.properties?.Description;
  if (descProp?.type === "rich_text") {
    description = descProp.rich_text.map((t) => t.plain_text).join("");
  }

  // Status
  const statusProp = page.properties?.Status;
  const status = statusProp?.select?.name || "Backlog";

  // Priority
  const priorityProp = page.properties?.Priority;
  const priority = priorityProp?.select?.name || "Medium";

  return {
    id: page.id,
    title,
    description,
    status,
    priority,
    createdAt: page.created_time,
    updatedAt: page.last_edited_time,
  };
}
