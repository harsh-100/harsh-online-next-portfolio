import { useEffect, useState } from "react";
import Parser from "rss-parser";
import { NextSeo } from "next-seo";

const PodcastsPage = () => {
  const [podcasts, setPodcasts] = useState([]);

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        const parser = new Parser();
        // Using a CORS proxy if needed, or fetching directly if allowed
        // Note: Client-side RSS fetching often runs into CORS issues. 
        // Ideally this should be done in getStaticProps or getServerSideProps.
        // For now, we'll try fetching directly or via a proxy if this fails.
        const feed = await parser.parseURL("https://anchor.fm/s/3bccfb9c/podcast/rss");

        setPodcasts(feed.items);
      } catch (error) {
        console.error("Error fetching podcasts:", error);
      }
    };

    fetchPodcasts();
  }, []);

  return (
    <>
      <NextSeo
        title="Podcasts ✦ Harsh Agarwal"
        description="Listen to the Indianmusk Podcast Show hosted by Harsh Agarwal."
        canonical="https://harshagarwal.dev/podcasts"
        openGraph={{
          url: 'https://harshagarwal.dev/podcasts',
          title: 'Podcasts ✦ Harsh Agarwal',
          description: 'Listen to the Indianmusk Podcast Show hosted by Harsh Agarwal.',
        }}
      />
      <div className="px-10 sm:px-20 md:px-32 lg:mb-12 lg:px-60 mx-auto max-w-[75rem]">
        <div className="mt-12 mb-12">
          <h1 className="text-3xl font-bold font-deca text-indigo-500 dark:text-[#4cc9f0] mb-8 text-center">
            Indianmusk Podcast Show
          </h1>

          <div className="mb-12">
            <iframe
              src="https://open.spotify.com/embed/show/0hG0fEutXvQNYkZGR2vZ7m?utm_source=generator"
              width="100%"
              height="152"
              frameBorder="0"
              allowfullscreen=""
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            ></iframe>
          </div>

          <div className="space-y-8">
            {podcasts.map((podcast, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{podcast.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{podcast.contentSnippet}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(podcast.pubDate).toLocaleDateString()}
                  </span>
                  <a
                    href={podcast.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-500 dark:text-[#4cc9f0] hover:underline font-medium"
                  >
                    Listen Episode &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PodcastsPage;
