const HowWeStart = ({ content }) => {
    return (
        <div className="mt-24 lg:mt-32 max-w-5xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-neutral-900 dark:text-white mb-16">
                {content.headline}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative">
                {/* Connecting line for desktop */}
                <div className="hidden md:block absolute top-[2.5rem] left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent z-0"></div>

                {content.steps.map((item, index) => (
                    <div key={index} className="relative z-10 flex flex-col items-center">
                        <div className="w-20 h-20 rounded-full bg-white dark:bg-neutral-900 border-4 border-indigo-100 dark:border-neutral-800 flex items-center justify-center mb-6 shadow-md">
                            <span className="text-lg font-bold text-[#6A00FF]">{item.step}</span>
                        </div>
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                            {item.title}
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-400">
                            {item.desc}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-12 text-center">
                <p className="text-lg font-medium text-neutral-500 dark:text-neutral-500">
                    {content.noPressure}
                </p>
            </div>
        </div>
    );
};

export default HowWeStart;
