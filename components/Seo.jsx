import Head from "next/head";
import { useRouter } from "next/router";

const Seo = ({
    title = "Harsh Agarwal ✦ Automation AI Engineer",
    description = "Harsh Agarwal is a Automation AI Engineer and Full-Stack Developer specializing in MERN stack, Power Apps, and building scalable digital products.",
    image = "https://res.cloudinary.com/dekbrmxgq/image/upload/v1767134693/harshagarwal_lyqawa.jpg", // Update with a real OG image URL if available
    type = "website",
    date,
}) => {
    const router = useRouter();
    const siteUrl = "https://harshagarwal.dev";
    const canonicalUrl = `${siteUrl}${router.asPath === "/" ? "" : router.asPath}`.split("?")[0];

    return (
        <Head>
            <title>{title}</title>
            <meta name="robots" content="follow, index" />
            <meta content={description} name="description" />
            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph */}
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content="Harsh Agarwal" />
            <meta property="og:description" content={description} />
            <meta property="og:title" content={title} />
            <meta property="og:image" content={image} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@harsh" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            {date && <meta property="article:published_time" content={date} />}
        </Head>
    );
};

export default Seo;
