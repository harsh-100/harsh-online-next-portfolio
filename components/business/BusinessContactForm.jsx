import { useState } from "react";
import { BsSend, BsCheckCircle } from "react-icons/bs";

const BusinessContactForm = ({ content }) => {
    const [problem, setProblem] = useState("");
    const [otherProblem, setOtherProblem] = useState("");
    const [name, setName] = useState("");
    const [contact, setContact] = useState("");
    const [method, setMethod] = useState("");

    const [submitting, setSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError("");

        try {
            const formData = {
                problem,
                otherProblem,
                name,
                contact,
                method
            };

            const response = await fetch('/api/contact-business', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setIsSuccess(true);
                // Reset form data in background
                setProblem("");
                setOtherProblem("");
                setName("");
                setContact("");
                setMethod("");
            } else {
                setError("Something went wrong. Please try again.");
            }
        } catch (err) {
            setError("Network error. Please try again later.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleReset = () => {
        setIsSuccess(false);
    };

    return (
        <section id="contact-form" className="mt-24 lg:mt-40 mb-20 px-4 relative scroll-mt-24">
            <div className="max-w-xl mx-auto bg-white dark:bg-neutral-900 rounded-3xl p-8 md:p-12 shadow-2xl shadow-indigo-500/10 border border-neutral-100 dark:border-neutral-800 transition-all duration-300">

                {!isSuccess ? (
                    <div className="animate-fade-in">
                        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-neutral-900 dark:text-white">
                            {content.headline}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="sr-only">Select your problem</label>
                                <select
                                    value={problem}
                                    onChange={(e) => setProblem(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border-2 border-transparent focus:border-[#6A00FF] focus:outline-none transition-colors text-neutral-900 dark:text-white appearance-none"
                                >
                                    <option value="" disabled>{content.selectPlaceholder}</option>
                                    {content.options.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>

                            {problem === "other" && (
                                <div className="animate-fade-in-down">
                                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                        {content.otherLabel}
                                    </label>
                                    <textarea
                                        value={otherProblem}
                                        onChange={(e) => setOtherProblem(e.target.value)}
                                        rows={3}
                                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border-2 border-transparent focus:border-[#6A00FF] focus:outline-none transition-colors text-neutral-900 dark:text-white"
                                        required
                                    />
                                </div>
                            )}

                            <div className="space-y-4">
                                <input
                                    type="text"
                                    placeholder={content.namePlaceholder}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border-2 border-transparent focus:border-[#6A00FF] focus:outline-none transition-colors text-neutral-900 dark:text-white"
                                />
                                <input
                                    type="text"
                                    placeholder={content.contactPlaceholder}
                                    value={contact}
                                    onChange={(e) => setContact(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border-2 border-transparent focus:border-[#6A00FF] focus:outline-none transition-colors text-neutral-900 dark:text-white"
                                />
                                <input
                                    type="text"
                                    placeholder={content.methodPlaceholder}
                                    value={method}
                                    onChange={(e) => setMethod(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border-2 border-transparent focus:border-[#6A00FF] focus:outline-none transition-colors text-neutral-900 dark:text-white"
                                />
                            </div>

                            {error && (
                                <p className="text-center text-red-500 text-sm">{error}</p>
                            )}

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full py-4 px-6 rounded-xl bg-[#6A00FF] hover:bg-[#5a00d6] text-white font-bold text-lg transition-transform transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {submitting ? content.sending : content.submitButton}
                                {!submitting && <BsSend className="ml-2 w-5 h-5" />}
                            </button>

                            <p className="text-center text-xs text-neutral-400 dark:text-neutral-600">
                                {content.privacy}
                            </p>
                        </form>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center animate-scale-up py-10">
                        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                            <BsCheckCircle className="w-10 h-10 text-green-600 dark:text-green-500" />
                        </div>

                        <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-4">
                            Message Received!
                        </h3>

                        <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-8 max-w-sm">
                            Thanks for reaching out. I&apos;ve received your inquiry and will review it shortly.
                        </p>

                        <button
                            onClick={handleReset}
                            className="py-3 px-8 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-medium hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                        >
                            Send another message
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default BusinessContactForm;
