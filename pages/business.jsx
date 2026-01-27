import { useState } from "react";
import { NextSeo } from "next-seo";
import Link from "next/link";
import BusinessHero from "@/components/business/BusinessHero";
import WhoThisIsFor from "@/components/business/WhoThisIsFor";
import WhatIDo from "@/components/business/WhatIDo";
import RealLifeUseCases from "@/components/business/RealLifeUseCases";
import WhyChooseMe from "@/components/business/WhyChooseMe";
import HowWeStart from "@/components/business/HowWeStart";
import BusinessContactForm from "@/components/business/BusinessContactForm";
import BusinessPageFooter from "@/components/business/BusinessPageFooter";
import { businessContent } from "@/utils/businessContent";

export default function Business() {
    const [language, setLanguage] = useState("de");
    const content = businessContent[language];

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === "en" ? "de" : "en"));
    };

    return (
        <>
            <NextSeo
                title={content.seo.title}
                description={content.seo.description}
                canonical="https://harshagarwal.dev/business"
                openGraph={{
                    url: 'https://harshagarwal.dev/business',
                    title: content.seo.title,
                    description: content.seo.description,
                    images: [
                        {
                            url: 'https://harshagarwal.dev/images/profile.jpeg',
                            width: 800,
                            height: 600,
                            alt: 'Harsh Agarwal',
                        },
                    ],
                    site_name: 'Harsh Agarwal',
                    locale: language === "en" ? "en_US" : "de_DE",
                }}
            />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": ["Service", "LocalBusiness"],
                        "name": "Harsh Agarwal - Business Automation & Web Design",
                        "description": content.seo.description,
                        "provider": {
                            "@type": "Person",
                            "name": "Harsh Agarwal",
                            "url": "https://harshagarwal.dev"
                        },
                        "areaServed": {
                            "@type": "Country",
                            "name": "Germany"
                        },
                        "serviceType": "Business Automation, Web Design, Workflow Optimization",
                        "offers": {
                            "@type": "Offer",
                            "description": "Free discussion. No obligation."
                        },
                        "url": "https://harshagarwal.dev/business"
                    })
                }}
            />

            <div className="min-h-screen transition-colors duration-300">
                <header className="absolute top-0 left-0 right-0 p-6 md:p-10 z-50 flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400 font-sans tracking-tight">
                        Harsh Agarwal
                    </Link>

                    <button
                        onClick={toggleLanguage}
                        className="font-medium text-sm md:text-base px-4 py-2 rounded-full border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-neutral-900 dark:text-white"
                    >
                        <span className={language === "en" ? "font-bold" : "text-neutral-400"}>EN</span>
                        <span className="mx-2 text-neutral-300 dark:text-neutral-700">|</span>
                        <span className={language === "de" ? "font-bold" : "text-neutral-400"}>DE</span>
                    </button>
                </header>

                <main className="pb-20 pt-10">
                    <BusinessHero content={content.hero} />
                    <RealLifeUseCases content={content.realLifeUseCases} />
                    <WhoThisIsFor content={content.whoThisIsFor} />
                    <WhatIDo content={content.whatIDo} />
                    <WhyChooseMe content={content.whyChooseMe} />
                    <HowWeStart content={content.howWeStart} />
                    <BusinessContactForm content={content.contactForm} />
                    <BusinessPageFooter content={content.footer} />
                </main>
            </div>
        </>
    );
}
