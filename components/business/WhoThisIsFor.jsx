import { FaCheckCircle } from "react-icons/fa";

const WhoThisIsFor = ({ content }) => {
    return (
        <div className="mt-24 lg:mt-32 max-w-4xl mx-auto px-4">
            <div className="bg-neutral-50 dark:bg-neutral-900 rounded-3xl p-8 md:p-12 border border-neutral-200 dark:border-neutral-800">
                <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400 mb-8">
                    {content.headline}
                </h2>

                <ul className="space-y-4">
                    {content.struggles.map((struggle, index) => (
                        <li key={index} className="flex items-start text-lg text-neutral-700 dark:text-neutral-300">
                            <FaCheckCircle className="mt-1.5 mr-3 min-w-[1.25rem] text-[#FF6B00]" />
                            {struggle}
                        </li>
                    ))}
                </ul>

                <div className="mt-10 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-center">
                    <p className="text-xl md:text-2xl font-semibold text-neutral-800 dark:text-neutral-200">
                        {content.clarity}
                        <br />
                        <span className="text-[#6A00FF]">{content.systems}</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WhoThisIsFor;
