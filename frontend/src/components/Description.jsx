const Description = ({ name, description }) => {
    return (
        <div>
            <h2 className="font-semibold text-xs sm:text-xs md:text-3xl mb-5">
                About {name}
            </h2>
            <p className="mt-8 max-w-4xl text-xl text-gray-500">
                {description}
            </p>
        </div>
    );
};

export default Description;
