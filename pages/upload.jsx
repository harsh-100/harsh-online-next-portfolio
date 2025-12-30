import { NextSeo } from "next-seo";
import ProjectCard from "@/components/ProjectCard";
import { useEffect } from "react";

export default function UploadComponent() {
  useEffect(() => {
    console.clear();
    console.log.apply(console, [
      "%c These are some of my notable projects I worked on. 🍾\n",
      "color: #fff; background: #8000ff; padding:5px 0;",
    ]);
  }, []);

  return (
    <div className="px-10 sm:px-20 md:px-32 md:-mb-52 lg:mb-0 lg:px-60 mx-auto max-w-[75rem]">
      <NextSeo
        title="Upload ✦ Harsh Agarwal"
        description="Upload a mini blog."
        noindex={true}
      />
      <main className="min-h-screen max-w-screen">
        <div className="pt-24 flex flex-col items-cen mx-auto">
          <h2 className="selection:text-black/40 dark:selection:text-white/40 bg-gradient-to-br from-green-400 to-blue-600 bg-clip-text text-transparent items-center mx-auto text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold">
            Upload a mini blog
          </h2>
          <div className="mt-8 mx-auto max-w-md">
            <input
              className="w-full px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Heading"
              type="text"
            />
            <input
              className="mt-4 w-full px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Description"
              type="text"
            />
            <button className="mt-4 px-4 py-2 text-white bg-green-400 rounded-lg shadow-sm hover:bg-green-500">
              Submit
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
