import { FaLaptopCode, FaWpforms, FaCogs, FaRobot } from "react-icons/fa";

const WhatIDo = ({ content }) => {
    // Map icons to the dynamic content based on index since content is just text
    const icons = [FaLaptopCode, FaWpforms, FaRobot, FaCogs];
    const iconColor = "#6A00FF";

    return (
        <div className="mt-20 lg:mt-32 max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12">
                <div className="md:w-1/2 rounded-2xl p-8 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-neutral-800 dark:to-neutral-900">
                    <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
                        {content.headline}
                    </h2>
                    <div className="text-lg lg:text-xl font-medium text-neutral-600 dark:text-neutral-400">
                        <p>{content.noComplex}</p>
                        <p>{content.noOverEngineering}</p>
                        <p className="text-[#FF6B00] font-bold mt-2">{content.onlyHelp}</p>
                    </div>
                </div>

                <div className="md:w-1/2 mt-10 md:mt-0 md:pl-12">
                    <h3 className="text-2xl font-semibold text-neutral-800 dark:text-neutral-200 mb-8">
                        {content.helpWith}
                    </h3>
                    <ul className="space-y-6">
                        {content.services.map((serviceText, index) => {
                            const Icon = icons[index] || FaCogs;
                            return (
                                <li key={index} className="flex items-center text-lg text-neutral-700 dark:text-neutral-300 group">
                                    <div className="p-3 rounded-lg bg-white dark:bg-neutral-800 shadow-sm mr-4 group-hover:shadow-md transition-shadow">
                                        <Icon className="w-6 h-6 text-[#6A00FF]" />
                                    </div>
                                    {serviceText}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default WhatIDo;
