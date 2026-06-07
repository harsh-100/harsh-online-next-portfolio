import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import { IoGameController } from "react-icons/io5";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";

const Header = () => {
  const { systemTheme, theme, setTheme } = useTheme();
  const router = useRouter().asPath;
  const [mounted, setMounted] = useState(false);
  let Links = [
    { name: "Timeline", link: "/timeline" },
    { name: "Work", link: "/work" },
    { name: "About", link: "/about" },
    { name: "Tech", link: "/tech" },
  ];
  const moreLinks = [
    { name: "Ideas", link: "/ideas" },
    { name: "Kanban", link: "/kanban" },
    { name: "Podcast", link: "/podcasts", external: true },
    { name: "Books", link: "/bookshelf" },
    { name: "Confused", link: "/confused" },
  ];
  const [isScrolled, setIsScrolled] = useState(false);
  let [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const touchRef = useRef();
  const clickHandler = (link) => {
    if (router != link) {
      setTimeout(() => {
        setOpen(false);
      }, 700);
    }
  };
  const useOutsideAlerter = (ref) => {
    useEffect(() => {
      /**
       * Alert if clicked on outside of element
       */
      function handleClickOutside(event) {
        if (ref.current && !ref.current.contains(event.target)) {
          setOpen(false);
          setMoreOpen(false);
        }
      }
      // Bind the event listener
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        // Unbind the event listener on clean up
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [ref]);
  };
  useOutsideAlerter(touchRef);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 70) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    setMounted(true);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const currentTheme = mounted ? (theme === "system" ? systemTheme : theme) : "light";
  return (
    <div className="sticky top-4 z-40 w-full px-4 md:px-10 flex items-center">
      <nav
        ref={touchRef}
        className={`${isScrolled && "bg-opacity-[0.5] shadow-md drop-shadow-lg "
          } font-medium duration-500 bg-opacity-50 transition-all linear z-40 dark:text-white w-[75%] sm:w-[75%] md:w-[70%] lg:w-[55%] xl:w-[50%] max-w-6xl mx-auto  bg-white dark:bg-[#35353579] ${open && "dark:bg-[#000] bg-opacity-100"
          } drop-shadow-xs backdrop-blur-sm top-4 sticky rounded-2xl`}
      >
        <div className="flex justify-between md:space-x-10 lg:space-x-12 xl:space-x-16 md:flex items-center place-items-center md:justify-center py-3 md:px-10 px-8">
          <div className="select-none order-2 md:order-1 cursor-pointer flex items-center text-gray-800">
            {/* replace it with svg image of logo for my site reminder_1 */}
            <Link href={"/"} className="">
              <h3
                className={`text-lg font-bold ${currentTheme === "dark" ? "text-white" : "text-black"
                  } `}
              >
                Harsh
              </h3>
            </Link>
          </div>
          {currentTheme === "dark" ? (
            <button
              onClick={() => {
                setTheme("light");
              }}
              className="w-max md:order-8 fill-purple-600 "
            >
              <MdOutlineLightMode className="w-4 h-4 " />{" "}
            </button>
          ) : (
            <button
              onClick={() => {
                setTheme("dark");
              }}
              className="w-max md:order-8 fill-purple-600 "
            >
              <MdOutlineDarkMode className="w-4 h-4" />{" "}
            </button>
          )}

          <div
            onClick={() => setOpen(!open)}
            className="transition-all duration-500 ease-in order-3 text-lg flex flex-col space-y-[0.2rem]  cursor-pointer items-center font-semibold md:hidden"
          >
            <div
              className={` ${open && "rotate-45 translate-y-[5px] "
                } relative rounded-xl origin-center transition-all duration-500 ease-in w-4 h-[0.1125rem] dark:bg-white/70 dark:text-white/70 fill-black text-black bg-black`}
            ></div>
            <div
              className={` ${open && "opacity-0 translate-x-20"
                } relative rounded-xl origin-center transition-all duration-1000 ease-in-out w-4 h-[0.1rem] dark:bg-white/70 dark:text-white/70 fill-black text-black bg-black `}
            ></div>
            <div
              className={` ${open && "-rotate-45 -translate-y-[5px]"
                } relative rounded-xl origin-center transition-all duration-500 ease-in w-4 h-[0.1125rem] dark:bg-white/70 dark:text-white/70 fill-black text-black bg-black`}
            ></div>
          </div>
          <ul
            className={` rounded-3xl md:rounded-none  ${open ? "dark:bg-[#000]" : "dark:bg-[#35353500]"
              } bg-white  py-4 md:py-0 md:bg-inherit font-semibold order-4 md:flex md:items-center md:pb-0 pb-8 absolute md:static bg-light-blue md:bg-none md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 lg:transition-none transition-all duration-500 ease-in ${open ? "top-[3.5rem]" : "top-[-490px]"
              }`}
          >
            {Links.map((link) => (
              <li key={link.name} className="md:ml-8 text-base md:my-0 my-7">
                <Link
                  href={link.link}
                  onClick={() => clickHandler(`${link.name}`)}
                  className={`${router === link.link
                    ? " text-purple-400 font-out"
                    : " text-gray-700 dark:text-white font-out"
                    } hover:text-purple-500 dark:hover:text-purple-500 duration-500`}
                >
                  <span>
                    {link.name}
                    {link.name === "Timeline" && (
                      <sup className="font-semibold text-[8px] border-sky-100 rounded bg-red-600 px-1 text-white">
                        1
                      </sup>
                    )}
                  </span>
                </Link>
              </li>
            ))}

            <li className="md:ml-8 text-base md:my-0 my-7 relative">
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="flex items-center gap-1 text-gray-700 dark:text-white font-out hover:text-purple-500 dark:hover:text-purple-500 duration-500"
              >
                More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${moreOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <ul
                className={`${moreOpen ? "block" : "hidden"
                  } mt-3 md:mt-0 pl-3 md:pl-0 space-y-3 md:space-y-0 md:absolute md:right-0 md:top-9 md:min-w-[170px] md:rounded-xl md:shadow-xl md:border md:border-gray-100 md:dark:border-white/10 md:bg-white md:dark:bg-[#1a1a1a] md:py-2 md:z-50`}
              >
                {moreLinks.map((item) =>
                  item.external ? (
                    <li key={item.name} className="md:px-4 md:py-2 md:hover:bg-gray-100 md:dark:hover:bg-white/5">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setMoreOpen(false);
                          clickHandler(item.link);
                        }}
                        className="block text-gray-700 dark:text-white font-out hover:text-purple-500 dark:hover:text-purple-500 duration-500"
                      >
                        {item.name}
                      </a>
                    </li>
                  ) : (
                    <li key={item.name} className="md:px-4 md:py-2 md:hover:bg-gray-100 md:dark:hover:bg-white/5">
                      <Link
                        href={item.link}
                        onClick={() => {
                          setMoreOpen(false);
                          clickHandler(item.name);
                        }}
                        className={`${router === item.link
                          ? "text-purple-400 font-out"
                          : "text-gray-700 dark:text-white font-out"
                          } block hover:text-purple-500 dark:hover:text-purple-500 duration-500`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </li>
          </ul>
        </div>
      </nav>


      <div className="ml-3 md:ml-4 flex-shrink-0">
        <a
          href="https://game.harshagarwal.dev"
          target="_blank"
          rel="noopener noreferrer"
          title="Play the game! 🎮"
          className="group relative inline-flex items-center justify-center p-3 md:px-5 md:py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 bg-[length:200%_100%] shadow-lg shadow-purple-500/40 hover:shadow-purple-500/70 hover:bg-[position:100%_0] transition-all duration-500 transform hover:-translate-y-1 active:scale-95 hover:text-white animate-pulse"
        >
          <IoGameController className="h-5 w-5 md:mr-2 group-hover:rotate-12 transition-transform duration-300" />
          <span className="hidden md:inline">Game Resume</span>
        </a>
      </div>

      <div className="ml-3 md:ml-4 flex-shrink-0">
        <a
          href="/Documents/Harsh-resume-germany.docx"
          download
          onClick={() => alert("Edit it & make your own resume😂. NO MORE PROCRASTINATION (That's why I'm using docx format BOY 😂). I understand the pain")}
          title="You can download and Edit to make your own resume 😂"
          className="inline-flex items-center justify-center p-3 md:px-5 md:py-2.5 border border-transparent text-sm font-medium rounded-xl shadow-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 hover:text-white"
        >
          <span className="hidden md:inline mr-2">Resume</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Header;
