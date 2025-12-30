import Head from "next/head";
import BookShelf from "@/components/BookShelf";

export default function BookshelfPage() {
  return (
    <>
      <Head>
        <title>Bookshelf ✦ Harsh Agarwal</title>
        <meta name="description" content="Books read by Harsh Agarwal (Indianmusk)" />
      </Head>
      <div className="px-10 sm:px-20 md:px-32 lg:mb-12 lg:px-60 mx-auto max-w-[75rem]">
        <BookShelf />
      </div>
    </>
  );
}
