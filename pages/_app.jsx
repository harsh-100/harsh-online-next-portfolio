import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "@/styles/globals.css";
import { ThemeProvider } from "next-themes";
import { DefaultSeo } from "next-seo";

import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isBusinessPage = router.pathname === "/business";

  return (
    <ThemeProvider enableSystem={true} attribute="class">
      <DefaultSeo
        titleTemplate="%s | Harsh Agarwal"
        defaultTitle="Harsh Agarwal | Automation AI Engineer"
        description="Harsh Agarwal is a Automation AI Engineer specializing in the MERN stack, Next.js, and Power Apps. Explore my portfolio for projects, blogs, and more."
        openGraph={{
          type: 'website',
          locale: 'en_US',
          url: 'https://harshagarwal.dev/',
          siteName: 'Harsh Agarwal',
          images: [
            {
              url: 'https://res.cloudinary.com/dekbrmxgq/image/upload/v1767134693/harshagarwal_lyqawa.jpg', // Ensure this image exists or update path
              width: 1200,
              height: 630,
              alt: 'Harsh Agarwal Portfolio',
            },
          ],
        }}
        twitter={{
          handle: '@harshagarwal', // Replace with actual handle if different
          site: '@harshagarwal',
          cardType: 'summary_large_image',
        }}
      />
      <main className="land relative z-10">
        {!isBusinessPage && <Header />}
        <Component {...pageProps} />
        {!isBusinessPage && <Footer />}
      </main>
    </ThemeProvider>
  );
}
