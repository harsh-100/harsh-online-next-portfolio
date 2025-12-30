import { NextSeo } from "next-seo";
import BookShelf from "@/components/BookShelf";

export default function BookshelfPage() {
  return (
    <>
      <NextSeo
        title="Bookshelf ✦ Harsh Agarwal"
        description="Books read by Harsh Agarwal (Indianmusk)"
        canonical="https://harshagarwal.dev/bookshelf"
        openGraph={{
          url: 'https://harshagarwal.dev/bookshelf',
          title: 'Bookshelf ✦ Harsh Agarwal',
          description: 'Books read by Harsh Agarwal (Indianmusk)',
        }}
      />
      <div className="px-10 sm:px-20 md:px-32 lg:mb-12 lg:px-60 mx-auto max-w-[75rem]">
        <BookShelf />
      </div>
    </>
  );
}
