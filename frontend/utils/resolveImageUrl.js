const resolveImageUrl = (image) => {
    return new URL('../src/assets/images/' + image, import.meta.url).href;
};

export default resolveImageUrl;
