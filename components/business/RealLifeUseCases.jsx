import { BsChatDots, BsClockHistory, BsGlobe, BsPersonCheck } from "react-icons/bs";

const RealLifeUseCases = ({ content }) => {
    // Icons need to be mapped manually or passed, but since content structure matches array index...
    // Let's assume the array order is consistent with the icons we want
    const icons = [BsChatDots, BsClockHistory, BsGlobe, BsPersonCheck];

    return (
        <div className="mt-24 lg:mt-32 max-w-7xl mx-auto px-4">
            <h2 className="text-center text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400 mb-16">
                {content.headline}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {content.cases.map((useCase, index) => {
                    const Icon = icons[index] || BsChatDots;
                    return (
                        <div
                            key={index}
                            className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 shadow-xl shadow-neutral-100/50 dark:shadow-none hover:border-[#6A00FF]/30 transition-colors"
                        >
                            <div className="flex items-center mb-6">
                                <div className="p-3 rounded-full bg-indigo-50 dark:bg-neutral-800 text-[#6A00FF]">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h3 className="ml-4 text-xl font-bold text-neutral-900 dark:text-white">
                                    {useCase.title}
                                </h3>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-red-500 mb-1">{content.labels.problem}</p>
                                    <p className="text-neutral-600 dark:text-neutral-400">{useCase.problem}</p>
                                </div>

                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-blue-500 mb-1">{content.labels.solution}</p>
                                    <p className="text-neutral-600 dark:text-neutral-400">{useCase.solution}</p>
                                </div>

                                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800">
                                    <p className="text-xs font-bold uppercase tracking-wider text-green-500 mb-2">{content.labels.result}</p>
                                    <ul className="space-y-1">
                                        {useCase.result.map((res, i) => (
                                            <li key={i} className="flex items-center text-neutral-800 dark:text-neutral-200 font-medium">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>
                                                {res}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default RealLifeUseCases;
