const BusinessPageFooter = ({ content }) => {
    return (
        <div className="text-center mb-10 px-4">
            <h3 className="text-xl md:text-2xl font-medium text-neutral-600 dark:text-neutral-400">
                {content.focus}
                <br />
                <span className="text-neutral-900 dark:text-white font-bold mt-2 block">
                    {content.systems}
                </span>
            </h3>
        </div>
    );
};

export default BusinessPageFooter;
