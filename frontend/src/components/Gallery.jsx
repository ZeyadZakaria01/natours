import resolveImageUrl from '../../utils/resolveImageUrl';

const Gallery = ({ images }) => {
    return (
        <div className="max-w-fit px-8 md:px-12 mx-auto py-12 lg:py-10 space-y-24 h-full flex flex-col justify-center">
            <div className="flex flex-col sm:flex-row mx-auto">
                {images.map((image, index) => (
                    <div key={index}>
                        <img
                            src={resolveImageUrl(`/tours/${image}`)}
                            className="rounded-xl rotate-6 hover:rotate-0 duration-500 hover:-translate-y-12 h-full w-full object-cover hover:scale-125 transform origin-bottom"
                            alt="gallery"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;
