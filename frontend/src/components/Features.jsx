import Guides from './Guides';
import Facts from './Facts';
import Description from './Description';

const Features = ({ tour }) => {
    return (
        <div className="py-12 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Description */}
                <div className="flex flex-col border-2 rounded-lg border-gray-200 border-opacity-50 p-8 h-full bg-gray-150 ">
                    <Description
                        name={tour.name}
                        description={tour.description}
                    />
                </div>

                {/* Facts and Guides */}
                <div className="flex flex-col space-y-4 h-full">
                    {/* Facts */}
                    <div className="flex border-2 rounded-lg border-gray-200 border-opacity-50 p-8 bg-gray-150">
                        <Facts
                            date={tour.startDates[0]}
                            difficulty={tour.difficulty}
                            participants={tour.maxGroupSize}
                            rating={tour.ratingsAverage}
                        />
                    </div>

                    {/* Guides */}
                    <div className="flex border-2 rounded-lg border-gray-200 border-opacity-50 p-8 flex-grow bg-gray-150">
                        <Guides guides={tour.guides} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Features;
