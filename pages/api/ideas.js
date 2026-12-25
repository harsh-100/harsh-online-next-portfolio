import { Client } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_TOKEN });
const databaseId = process.env.NOTION_DATABASE_ID;

export default async function handler(req, res) {
  // Verify PIN on every request
  const pin = req.headers["x-secret-pin"];
  if (pin !== process.env.MY_SECRET_PIN) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    switch (req.method) {
      case "GET":
        return await getIdeas(req, res);
      case "POST":
        return await createIdea(req, res);
      case "PATCH":
        return await updateIdea(req, res);
      case "PUT":
        return await toggleStatus(req, res);
      default:
        return res.status(405).json({ error: "Method not allowed" });
    }
  } catch (error) {
    console.error("Notion API error:", error);
    return res.status(500).json({ error: "Failed to process request" });
  }
}

async function getIdeas(req, res) {
  // Notion returns max 100 results per query, so follow the cursor to get all
  const results = [];
  let cursor = undefined;
  do {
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
          page_size: 100,
          sorts: [{ timestamp: "created_time", direction: "descending" }],
          ...(cursor ? { start_cursor: cursor } : {}),
        }),
      }
    );

    if (!response.ok) {
      const err = await response.json();
      console.error("Notion query error:", err);
      return res.status(500).json({ error: "Failed to fetch ideas" });
    }

    const data = await response.json();
    results.push(...data.results);
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);

  const ideas = results.map((page) => {
    // Get the title property (first title-type property found)
    let ideaText = "";
    for (const key in page.properties) {
      const prop = page.properties[key];
      if (prop.type === "title") {
        ideaText = prop.title.map((t) => t.plain_text).join("");
        break;
      }
    }
    // Get the Active status property
    const statusProp = page.properties["Active"];
    const status = statusProp?.status?.name || "Active";

    return {
      id: page.id,
      idea: ideaText,
      status,
      createdAt: page.created_time,
      updatedAt: page.last_edited_time,
    };
  });

  return res.status(200).json({ ideas });
}

async function createIdea(req, res) {
  const { idea } = req.body;

  if (!idea || !idea.trim()) {
    return res.status(400).json({ error: "Idea text is required" });
  }

  const response = await notion.pages.create({
    parent: { database_id: databaseId },
    properties: {
      Ideas: {
        title: [{ text: { content: idea.trim() } }],
      },
      Active: {
        status: { name: "Active" },
      },
    },
  });

  return res.status(201).json({
    id: response.id,
    idea: idea.trim(),
    status: "Active",
    createdAt: response.created_time,
    updatedAt: response.last_edited_time,
  });
}

async function updateIdea(req, res) {
  const { id, idea } = req.body;

  if (!id || !idea || !idea.trim()) {
    return res.status(400).json({ error: "ID and idea text are required" });
  }

  const response = await notion.pages.update({
    page_id: id,
    properties: {
      Ideas: {
        title: [{ text: { content: idea.trim() } }],
      },
    },
  });

  const statusProp = response.properties?.["Active"];
  const status = statusProp?.status?.name || "Active";

  return res.status(200).json({
    id: response.id,
    idea: idea.trim(),
    status,
    createdAt: response.created_time,
    updatedAt: response.last_edited_time,
  });
}

async function toggleStatus(req, res) {
  const { id, status } = req.body;

  if (!id || !status) {
    return res.status(400).json({ error: "ID and status are required" });
  }

  const newStatus = status === "Active" ? "InActive" : "Active";

  const response = await notion.pages.update({
    page_id: id,
    properties: {
      Active: {
        status: { name: newStatus },
      },
    },
  });

  return res.status(200).json({
    id: response.id,
    status: newStatus,
  });
}
