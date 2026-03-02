import CategoryCard from "@/components/CategoryCard";
import Flash from "@/public/Flash.svg";
import HeroBlack from "@/public/hero-black.jpg";
import HeroWhite from "@/public/hero-black.jpg";
import Image from "next/image";
import { NextSeo } from "next-seo";
import Rocket from "@/public/Rocket.svg";
import Script from "next/script";
import Sparkles from "@/public/Sparkles.svg";
import love_black from "@/public/love-black.svg";
import love_white from "@/public/love-white.svg";
import { useEffect } from "react";
import { useTheme } from "next-themes";

export default function About() {
  const { systemTheme, theme, setTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    console.clear();
    console.log.apply(console, [
      "%c A brief intro about my self. Well a little brag about myself. 🐼\n",
      "color: #fff; background: #8000ff; padding:5px 0;",
    ]);
  }, []);

  return (
    <div className="px-10 sm:px-20 md:px-32 lg:mb-12 lg:px-60 mx-auto max-w-[75rem]">
      <NextSeo
        title="About ✦ Harsh Agarwal"
        description="Learn more about Harsh Agarwal, a Full-Stack Developer and Automation Engineer based in Dortmund, Germany."
        canonical="https://harshagarwal.dev/about"
        openGraph={{
          url: 'https://harshagarwal.dev/about',
          title: 'About ✦ Harsh Agarwal',
          description: 'Learn more about Harsh Agarwal, a Full-Stack Developer and Automation Engineer based in Dortmund, Germany.',
          images: [
            {
              url: 'https://harshagarwal.dev/images/profile.jpeg',
              width: 800,
              height: 600,
              alt: 'Harsh Agarwal Profile',
            },
          ],
        }}
      />
      <main className="  max-w-screen ">
        <Script
          src="https://platform.linkedin.com/badges/js/profile.js"
          strategy="afterInteractive"
        />
        <div className=" mx-auto pt-16 -pb-10 max-w-7xl">
          <div className=" mx-auto flex flex-col ">
            <h1
              className={`mt-6 mb-12 bg-gradient-to-br to-blue-500 via-red-400/90 from-yellow-500  bg-clip-text text-transparent selection:text-gray-700 dark:selection:text-white/90 items-center mx-auto text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold`}
            >
              About
            </h1>
            <div className="mx-auto transition-all duration-1000 ease-in-out -mt-8">
              <Image
                src="/images/profile.jpeg"
                height={600}
                width={600}
                className="select-none h-40 w-40 rounded-full"
                alt="Harsh Agarwal"
                priority
              />
            </div>
            <p className="mt-8 max-w-xl text-center md:w-[70%] mx-auto text-sm md:text-base lg:text-xl mb-2 px-2">
              Little about me. Also, It&apos;s not that hard to find me.
            </p>
            <div className="select-none flex justify-center space-x-4 items-center mt-2 text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="124"
                height="14"
                fill="currentColor"
                className=" fill-gray-300  rotate-180"
              >
                <path d="M0.466181 9.35938C1.28178 11.6167 3.44138 14 6.28256 14L6.40126 13.9497C7.46574 13.917 8.6719 13.5571 9.63683 12.8442C10.3414 12.3223 10.9196 11.6108 11.2144 10.6987C11.3982 10.0728 11.4556 9.4126 11.3791 8.76221C11.3025 8.11182 11.0919 7.48584 10.7664 6.92579C10.3184 6.20362 9.69044 5.62452 8.9476 5.25293C8.20475 4.88135 7.37767 4.73145 6.55825 4.81934C6.47401 4.82325 6.38977 4.84473 6.31319 4.88331C6.23661 4.92188 6.16768 4.97657 6.11025 5.04346C6.05664 5.11036 6.01069 5.18848 5.98389 5.27295C5.96091 5.35791 5.94943 5.44727 5.95708 5.53614C5.95708 5.62696 5.9724 5.71729 6.01069 5.80079C6.04515 5.88379 6.09876 5.95801 6.16385 6.01758C6.22895 6.07764 6.30553 6.12159 6.38977 6.14698C6.47401 6.17237 6.56208 6.17872 6.65015 6.16504C7.15941 6.08985 7.684 6.15137 8.16646 6.34375C8.64893 6.53614 9.07778 6.85303 9.41474 7.26465C9.7517 7.67676 9.98145 8.1709 10.0848 8.70069C10.1882 9.23047 10.1614 9.7793 10.0121 10.2964C9.49133 11.9565 7.56913 12.6104 6.40126 12.648C4.22634 12.7236 2.35392 10.8057 1.65703 8.875C1.45791 8.34717 1.33538 7.79346 1.28943 7.23243C1.25497 6.78614 1.27029 6.33497 1.33538 5.88868C1.48472 4.88086 1.88294 3.93262 2.49942 3.14014C3.64815 1.75049 5.49376 1.12159 7.68783 1.3667C10.2495 1.65625 12.0147 3.49854 12.8609 4.37891C13.0141 4.54737 13.1787 4.73926 13.351 4.94581L13.7263 5.41016C15.2503 7.30323 17.5401 10.1704 21.6065 8.32178C22.1771 8.01563 22.6557 7.55323 22.9927 6.98389C23.2645 6.53174 23.4368 6.0254 23.4981 5.5H123.51C123.659 5.5 123.789 5.4336 123.877 5.32862C123.954 5.24073 124 5.12598 124 5C124 4.72364 123.782 4.5 123.51 4.5H23.4598C23.3488 3.93848 23.1075 3.41211 22.7476 2.97266C22.2613 2.38233 21.5951 1.98584 20.8599 1.85108C20.4923 1.81055 20.1209 1.83838 19.7647 1.93067C19.5159 1.99561 19.2746 2.09229 19.0449 2.21973C18.4858 2.52881 18.0302 3.00489 17.7315 3.58643C17.6817 3.66358 17.6434 3.75147 17.6243 3.84424L17.6166 3.93897C17.6128 4.00147 17.6166 4.06397 17.6281 4.125C17.6511 4.21729 17.6894 4.30372 17.743 4.37891C17.8004 4.45459 17.8694 4.51661 17.9459 4.56153L18.057 4.60987C18.1068 4.62598 18.1565 4.63624 18.2063 4.64014C18.2638 4.64454 18.325 4.64014 18.3825 4.62647L18.4705 4.60059C18.5548 4.56788 18.6352 4.51661 18.6964 4.4502C18.7386 4.40723 18.773 4.35791 18.8037 4.30469L18.8458 4.21534C19.0181 3.86573 19.2861 3.57813 19.6154 3.3877C19.9485 3.19727 20.3238 3.11377 20.699 3.14649C21.1317 3.2417 21.5185 3.4878 21.8018 3.84375C22.0852 4.2002 22.2422 4.646 22.2498 5.1084C22.2307 5.51172 22.1158 5.9043 21.9167 6.24903C21.7176 6.59424 21.4342 6.88086 21.1011 7.08301C17.9 8.57325 16.2037 6.45411 14.7065 4.56788L14.6261 4.46241C14.3121 4.08252 14.0364 3.73633 13.7646 3.44825C12.8839 2.53663 10.8353 0.398442 7.82568 0.0590868C5.20658 -0.230464 2.96657 0.549321 1.53449 2.28516C0.979278 2.99317 0.565737 3.8042 0.30536 4.67237C0.209633 4.99805 0.133051 5.33155 0.0832729 5.67041C-0.104352 6.91358 0.0258367 8.18702 0.466181 9.35938Z"></path>
              </svg>
              <p className="text-[#000] dark:text-[#fff]">✦</p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="124"
                height="14"
                fill="currentColor"
                className=" fill-gray-300 -rotate-0 -scale-y-100 "
              >
                <path d="M0.466181 9.35938C1.28178 11.6167 3.44138 14 6.28256 14L6.40126 13.9497C7.46574 13.917 8.6719 13.5571 9.63683 12.8442C10.3414 12.3223 10.9196 11.6108 11.2144 10.6987C11.3982 10.0728 11.4556 9.4126 11.3791 8.76221C11.3025 8.11182 11.0919 7.48584 10.7664 6.92579C10.3184 6.20362 9.69044 5.62452 8.9476 5.25293C8.20475 4.88135 7.37767 4.73145 6.55825 4.81934C6.47401 4.82325 6.38977 4.84473 6.31319 4.88331C6.23661 4.92188 6.16768 4.97657 6.11025 5.04346C6.05664 5.11036 6.01069 5.18848 5.98389 5.27295C5.96091 5.35791 5.94943 5.44727 5.95708 5.53614C5.95708 5.62696 5.9724 5.71729 6.01069 5.80079C6.04515 5.88379 6.09876 5.95801 6.16385 6.01758C6.22895 6.07764 6.30553 6.12159 6.38977 6.14698C6.47401 6.17237 6.56208 6.17872 6.65015 6.16504C7.15941 6.08985 7.684 6.15137 8.16646 6.34375C8.64893 6.53614 9.07778 6.85303 9.41474 7.26465C9.7517 7.67676 9.98145 8.1709 10.0848 8.70069C10.1882 9.23047 10.1614 9.7793 10.0121 10.2964C9.49133 11.9565 7.56913 12.6104 6.40126 12.648C4.22634 12.7236 2.35392 10.8057 1.65703 8.875C1.45791 8.34717 1.33538 7.79346 1.28943 7.23243C1.25497 6.78614 1.27029 6.33497 1.33538 5.88868C1.48472 4.88086 1.88294 3.93262 2.49942 3.14014C3.64815 1.75049 5.49376 1.12159 7.68783 1.3667C10.2495 1.65625 12.0147 3.49854 12.8609 4.37891C13.0141 4.54737 13.1787 4.73926 13.351 4.94581L13.7263 5.41016C15.2503 7.30323 17.5401 10.1704 21.6065 8.32178C22.1771 8.01563 22.6557 7.55323 22.9927 6.98389C23.2645 6.53174 23.4368 6.0254 23.4981 5.5H123.51C123.659 5.5 123.789 5.4336 123.877 5.32862C123.954 5.24073 124 5.12598 124 5C124 4.72364 123.782 4.5 123.51 4.5H23.4598C23.3488 3.93848 23.1075 3.41211 22.7476 2.97266C22.2613 2.38233 21.5951 1.98584 20.8599 1.85108C20.4923 1.81055 20.1209 1.83838 19.7647 1.93067C19.5159 1.99561 19.2746 2.09229 19.0449 2.21973C18.4858 2.52881 18.0302 3.00489 17.7315 3.58643C17.6817 3.66358 17.6434 3.75147 17.6243 3.84424L17.6166 3.93897C17.6128 4.00147 17.6166 4.06397 17.6281 4.125C17.6511 4.21729 17.6894 4.30372 17.743 4.37891C17.8004 4.45459 17.8694 4.51661 17.9459 4.56153L18.057 4.60987C18.1068 4.62598 18.1565 4.63624 18.2063 4.64014C18.2638 4.64454 18.325 4.64014 18.3825 4.62647L18.4705 4.60059C18.5548 4.56788 18.6352 4.51661 18.6964 4.4502C18.7386 4.40723 18.773 4.35791 18.8037 4.30469L18.8458 4.21534C19.0181 3.86573 19.2861 3.57813 19.6154 3.3877C19.9485 3.19727 20.3238 3.11377 20.699 3.14649C21.1317 3.2417 21.5185 3.4878 21.8018 3.84375C22.0852 4.2002 22.2422 4.646 22.2498 5.1084C22.2307 5.51172 22.1158 5.9043 21.9167 6.24903C21.7176 6.59424 21.4342 6.88086 21.1011 7.08301C17.9 8.57325 16.2037 6.45411 14.7065 4.56788L14.6261 4.46241C14.3121 4.08252 14.0364 3.73633 13.7646 3.44825C12.8839 2.53663 10.8353 0.398442 7.82568 0.0590868C5.20658 -0.230464 2.96657 0.549321 1.53449 2.28516C0.979278 2.99317 0.565737 3.8042 0.30536 4.67237C0.209633 4.99805 0.133051 5.33155 0.0832729 5.67041C-0.104352 6.91358 0.0258367 8.18702 0.466181 9.35938Z"></path>
              </svg>
            </div>
          </div>
          <CategoryCard />
          <div className=" text-[0.92rem] text-base mx-12 font-light dark:text-white text-gray-900">
            <div className="mt-6 mb-12 font-normal text-gray-700 dark:text-white leading-relaxed space-y-6">
              <p>
                Hello! I’m <span className="font-bold text-indigo-500 dark:text-[#4cc9f0]">Harsh Agarwal</span>, a Full-Stack & Power Platform Developer based in Dortmund, Germany, currently pursuing my Master’s in Digital Transformation at FH Dortmund. I build digital products that don’t just work — they scale, perform, and improve real business operations.
              </p>
              <p>
                My journey in tech started back in India, where I completed my B.Tech in Computer Science with  <span className="font-semibold">doubts and Curiosity</span>. What will happen if? and lot more questions pushed me into solving problems in the simplest way possible — and that mindset has pushed me into working across industries like SaaS, data intelligence, and automation.
              </p>
              <p>
                Over the last few years, I have developed applications using the <span className="font-semibold">MERN Stack (React.js, Node.js, Next.js, MongoDB)</span> and later expanded into the <span className="font-semibold">Microsoft Power Platform</span> — building smarter internal tools that help companies operate faster and smarter. I’ve worked at companies including <span className="font-semibold">Ongraph Technologies</span> and <span className="font-semibold">Celebal Technologies</span> where I contributed to real-world systems and automation solutions used by thousands of users.
              </p>

              <div className="my-8 p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border-l-4 border-indigo-500">
                <p className="text-lg italic font-medium text-indigo-700 dark:text-indigo-300">
                  💡 I believe in this simple idea: Technology is powerful only when it empowers people.
                </p>
              </div>

              <p>
                From creating speech-to-text platforms, real-time apps, and automation workflows, to experimenting with datacenters and sustainability in Europe — I’m driven by curiosity and a desire to build impactful and meaningful things.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4 text-indigo-500 dark:text-[#4cc9f0] font-deca">🎯 What I Do</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Full-Stack development with <span className="font-semibold">Next.js, React, Node.js</span></li>
                <li>Building secure and scalable business tools on <span className="font-semibold">Power Apps & Power Automate</span></li>
                <li>Optimizing UI, performance, and cloud workflows</li>
                <li>Testing + automation using <span className="font-semibold">Playwright.js</span></li>
              </ul>
              <p className="mt-4">
                I love exploring the future — be it cloud, AI-driven automation, or sustainable digital infrastructures.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4 text-indigo-500 dark:text-[#4cc9f0] font-deca">🧭 Mission & Values</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Build with purpose</li>
                <li>Stay curious forever</li>
                <li>Make tech more human</li>
              </ul>
              <p className="mt-4">
                And yes — I love good design, clean code, and projects that genuinely challenge me.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4 text-indigo-500 dark:text-[#4cc9f0] font-deca">🚀 Outside the Code Editor</h2>
              <p>
                When I’m not coding, you’ll find me teaching, reading, creating content, working out, or discovering new tech in Europe!
              </p>

              <div className="mt-8 font-medium">
                👉 If you’re building something exciting, innovative, or a game-changer — I’d love to collaborate!
              </div>
            </div>

            <p className="text-gray-400 select-none font-semibold mb-1 dark:text-white/30 ">
              Contact
            </p>

            <p className="">
              While I may not be a widely recognized figure, i am readily
              available for connection on my social media platforms. <br />
              You can contact me on the{" "}
              <span className="text-red-700 font-bold">GMail</span>{" "}
              <a
                onClick={() =>
                  // take email from env
                  navigator.clipboard.writeText(process.env.ADMIN_EMAIL)
                }
                className=" underline underline-offset-4 decoration-2 decoration-purple-400 group select-all font-semibold dark:hover:text-purple-400 hover:text-purple-700 cursor-pointer select "
                href={`mailto:${process.env.ADMIN_EMAIL}`}
              >
                {" "}
                {process.env.ADMIN_EMAIL}
              </a>{" "}
              or <span className="text-blue-700 font-bold">LinkedIn</span>{" "}
              <a
                href="https://www.linkedin.com/in/harsh-agarwal-669221192/"
                className=" underline underline-offset-4 decoration-2 decoration-purple-400 font-semibold dark:hover:text-purple-400 hover:text-purple-700 cursor-pointer select"
                rel="noopener noreferrer"
                target="blank"
              >
                {" "}
                Harsh Agarwal
              </a>{" "}
              or you can DM me on{" "}
              <span className="text-orange-500 font-bold">Instagram</span>{" "}
              <a
                href="https://www.instagram.com/06_harsh_9219/"
                target="blank"
                rel="noopener noreferrer"
                className=" font-semibold underline underline-offset-4 decoration-2 decoration-purple-400 dark:hover:text-purple-400 hover:text-purple-700 cursor-pointer select "
              >
                {" "}
                @harsh{" "}
              </a>{" "}
            </p>

            <div className="mt-10 flex justify-center lg:hidden">
              {currentTheme === "dark" ? (
                <div
                  className="badge-base LI-profile-badge"
                  data-locale="en_US"
                  data-size="large"
                  data-theme="dark"
                  data-type="VERTICAL"
                  data-vanity="harsh-agarwal-669221192"
                  data-version="v1"
                >
                  <a
                    className="badge-base__link LI-simple-link"
                    href="https://de.linkedin.com/in/harsh-agarwal-669221192?trk=profile-badge"
                  >
                  </a>
                </div>
              ) : (
                <div
                  className="badge-base LI-profile-badge"
                  data-locale="en_US"
                  data-size="large"
                  data-theme="light"
                  data-type="VERTICAL"
                  data-vanity="harsh-agarwal-669221192"
                  data-version="v1"
                >
                  <a
                    className="badge-base__link LI-simple-link"
                    href="https://de.linkedin.com/in/harsh-agarwal-669221192?trk=profile-badge"
                  >
                    Harsh Agarwal
                  </a>
                </div>
              )}
            </div>
          </div>

          <aside className="hidden lg:block fixed right-6 top-1/4 z-20">
            <div className="rounded-xl border border-gray-200/60 dark:border-white/10 bg-white/80 dark:bg-black/50 p-3 shadow-lg backdrop-blur-sm">
              {currentTheme === "dark" ? (
                <div
                  className="badge-base LI-profile-badge"
                  data-locale="en_US"
                  data-size="large"
                  data-theme="dark"
                  data-type="VERTICAL"
                  data-vanity="harsh-agarwal-669221192"
                  data-version="v1"
                >
                  <a
                    className="badge-base__link LI-simple-link"
                    href="https://de.linkedin.com/in/harsh-agarwal-669221192?trk=profile-badge"
                  >
                  </a>
                </div>
              ) : (
                <div
                  className="badge-base LI-profile-badge"
                  data-locale="en_US"
                  data-size="large"
                  data-theme="light"
                  data-type="VERTICAL"
                  data-vanity="harsh-agarwal-669221192"
                  data-version="v1"
                >
                  <a
                    className="badge-base__link LI-simple-link"
                    href="https://de.linkedin.com/in/harsh-agarwal-669221192?trk=profile-badge"
                  >
                  </a>
                </div>
              )}
            </div>
          </aside>

          <div className="flex mx-auto justify-center mt-16 select-none">
            <span className="font-black font-app text-2xl md:text-3xl align-text-bottom tracking-wider mx-3 md:mx-6">
              Harsh Agarwal
            </span>
            {currentTheme === "dark" ? (
              <Image src={love_white} alt="love" width="30" className="-mt-4" />
            ) : (
              <Image src={love_black} alt="love" width="30" className="-mt-4" />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
