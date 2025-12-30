import Avatar_Black from "@/public/Avatar-black.svg";
import Avatar_White from "@/public/Avatar-white.svg";
import BooBlack from "@/public/boo-black.svg";
import BooWhite from "@/public/boo-white.svg";
import { BsArrowUpRight } from "react-icons/bs";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import WorkshopGallery from "@/components/WorkshopGallery";
import { NextSeo, SocialProfileJsonLd } from "next-seo";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useTheme } from "next-themes";

export default function Home() {
  const { systemTheme, theme, setTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    console.clear();
    console.log.apply(console, [
      "%c Designed and Developed by Harsh Agarwal %c %c🚀 %c\n",
      "color: #fff; background: #8000ff; padding:5px 0;",
      "color: #fff; background: #242424; padding:5px 0 5px 5px;",
      "background: #242424; padding:5px 0",
      "background: #242424; padding:5px 5px 5px 0",
    ]);
    console.log.apply(console, [
      "%c Thanks for stopping by, I’m currently looking to a new team of creative designers and developers.\n",
      "color: #fff; background: #8000ff; padding:5px 0;",
    ]);
  }, []);

  return (
    <>
      <NextSeo
        title="Harsh Agarwal ✦ Full-Stack Developer"
        description="Harsh Agarwal is a Full-Stack Developer and Automation Engineer specializing in MERN stack, Power Apps, and building scalable digital products."
        canonical="https://harshagarwal.dev/"
        openGraph={{
          url: 'https://harshagarwal.dev/',
          title: 'Harsh Agarwal ✦ Full-Stack Developer',
          description: 'Harsh Agarwal is a Full-Stack Developer and Automation Engineer specializing in MERN stack, Power Apps, and building scalable digital products.',
          images: [
            {
              url: 'https://harshagarwal.dev/images/profile.jpeg',
              width: 800,
              height: 600,
              alt: 'Harsh Agarwal Profile',
            },
          ],
          site_name: 'Harsh Agarwal',
        }}
        twitter={{
          handle: '@harsh',
          site: '@harsh',
          cardType: 'summary_large_image',
        }}
      />
      <SocialProfileJsonLd
        type="Person"
        name="Harsh Agarwal"
        url="https://harshagarwal.dev"
        sameAs={[
          "https://www.linkedin.com/in/harsh-agarwal-669221192/",
          "https://github.com/harsh-100",
          "https://twitter.com/harsh"
        ]}
      />
      <div className="lg:min-h-screen px-10 sm:px-20 md:px-32 lg:mb-12 lg:px-60 mx-auto max-w-[75rem]">
        <div className="lg:h-screen 2xl:h-max max-w-[90rem] mx-auto">
          <div className="flex flex-row justify-between  items-center mt-20">


            <div className="flex flex-col justify-between ml-4 hidden lg:block">
              <h2 className="flex sm:text-2xl md:text-2xl lg:text-2xl">
                <span className="font-semibold text-2xl">Since 2000 <br />
                  {/* <span className="text-[#717171bb]"></span> */}

                </span>
                <span>
                  <Image
                    src={currentTheme === "dark" ? BooWhite : BooBlack}
                    alt="boo"
                    width="50"
                    height="15"
                  />
                </span>
              </h2>

              <h3>
                <Link
                  href={"https://www.linkedin.com/in/harsh-agarwal-669221192/"}
                  target="_blank"
                  className="text-[#717171bb] flex items-center"
                >
                  <p>@harsh</p>
                  <BsArrowUpRight className="stroke-1 h-3" />
                </Link>
              </h3>


            </div>
            <div className="relative group">
              <Image
                src="/images/profile.jpeg"
                alt="harsh"
                width="350"
                height="150"
                style={{ width: "400px", height: "160px" }}
                className="rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out object-cover shadow-lg group-hover:shadow-2xl group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-lg pointer-events-none"></div>
            </div>
          </div>
          <div className="mt-12 text-base md:text-xl lg:text-xl xl:text-xl 2xl:text-xl">
            <p className="sm:leading-6 md:leading-6 lg:leading-8">
              <h1>Hi, I&apos;m <span className="text-[#FF6B00] font-bold">Harsh</span> 👋</h1>
              <h2 className="font-semibold">
                Full-Stack Developer & Automation Engineer
              </h2>
              <p className="text-neutral-700">
                I build
                <span className="font-bold text-[#6A00FF]"> fast</span>,
                <span className="font-bold text-[#007C6D]"> scalable</span> and
                <span className="font-bold text-[#FF2B6A]"> user-friendly</span> digital products.
                {/* crafted to make your ideas real and your work easier. */}
              </p>
              <p className="text-neutral-700 mt-2">
                What began as  <span className="underline decoration-wavy decoration-[#FF6B00]">curiosity</span> is now a passion for building
                <span className="font-semibold text-[#6A00FF]"> scalable products</span> and
                <span className="font-semibold text-[#FF2B6A]"> effortless experiences</span>.
              </p>


            </p>

          </div>
        </div>
        <div className="mt-20 mx-auto">
          <Experience />
        </div>
        <div className="mt-20 mx-auto">
          <WorkshopGallery />
        </div>
        <div className="mt-28 mx-auto ">
          <Contact />
        </div>
      </div>
    </>
  );
}
