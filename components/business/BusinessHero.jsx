import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

const BusinessHero = ({ content }) => {
    return (
        <div className="flex flex-col items-center justify-center text-center mt-20 lg:mt-32 px-4">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-500 pb-4 max-w-5xl">
                {content.headline}
            </h1>
            <p className="mt-6 text-lg md:text-xl lg:text-2xl text-neutral-600 dark:text-neutral-400 max-w-3xl">
                {content.subHeadline}
            </p>

            <div className="mt-10 flex flex-col items-center">
                <Link
                    href="#contact-form"
                    className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-neutral-900 font-lg rounded-full hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-900"
                >
                    {content.cta}
                    <BsArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-500">
                    {content.subCta}
                </p>
            </div>
        </div>
    );
};

export default BusinessHero;
