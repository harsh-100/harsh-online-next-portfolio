import { BsShieldCheck } from "react-icons/bs";

const WhyChooseMe = ({ content }) => {
    return (
        <div className="mt-24 lg:mt-32 max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-12">
                {content.headline}
            </h2>

            <div className="bg-gradient-to-b from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-950 rounded-3xl p-8 md:p-12 shadow-sm border border-neutral-200 dark:border-neutral-800">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    {content.reasons.map((reason, index) => (
                        <li key={index} className={`flex items-center text-lg text-neutral-700 dark:text-neutral-300 ${index === content.reasons.length - 1 ? "md:col-span-2 md:justify-center" : ""}`}>
                            <BsShieldCheck className="w-6 h-6 text-[#007C6D] mr-3 flex-shrink-0" />
                            {reason}
                        </li>
                    ))}
                </ul>

                <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
                    <p className="text-xl font-semibold text-neutral-800 dark:text-neutral-200">
                        {content.trust}
                        <br />
                        <span className="text-[#007C6D]">{content.understand}</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WhyChooseMe;
