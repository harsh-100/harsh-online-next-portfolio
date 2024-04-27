// pages/index.js

import { useEffect, useState } from "react";

const IndexPage = () => {
  const [podcasts, setPodcasts] = useState([]);

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        const response = await fetch(
          "https://api.spotify.com/v1/shows/3bccfb9c/episodes",
          {
            headers: new Headers({
              Authorization: "Bearer 38bS44xjbVVZ3No3ByF1dJ",
              //   "Content-Type": "application/x-www-form-urlencoded",
            }),
          }
        );

        console.log("This is the dat ", await response.json());
        const xmlText = await response.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "text/xml");
        const items = xmlDoc.querySelectorAll("item");
        const podcastsData = Array.from(items).map((item) => {
          return {
            title: item.querySelector("title").textContent,
            description: item.querySelector("description").textContent,
            audioUrl: item.querySelector("enclosure").getAttribute("url"),
            pubDate: item.querySelector("pubDate").textContent,
          };
        });
        setPodcasts(podcastsData);
      } catch (error) {
        console.error("Error fetching podcasts:", error);
      }
    };

    fetchPodcasts();
  }, []);

  return (
    <div>
      {/* <h1>Podcasts</h1> */}
      <iframe
        src="https://www.listennotes.com/podcasts/indianmusk-podcast-show-harsh-agarwal-YMwRtxWdmF9/embed/"
        height="600px"
        width="100%"
        // style="width: 1px; min-width: 100%;"
        frameborder="0"
        scrolling="no"
        loading="lazy"
      ></iframe>
      <ul>
        {podcasts.map((podcast, index) => (
          <li key={index}>
            <h3>{podcast.title}</h3>

            <p>{podcast.description}</p>
            <audio controls>
              <source src={podcast.audioUrl} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
            <p>{podcast.pubDate}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default IndexPage;
