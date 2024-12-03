const multer = require('multer');

const multerStorage = multer.memoryStorage();
const multerFilter = (req, file, cb) => {
    if (file.mimetype.split('/')[0] === 'image') {
        cb(null, true);
    } else {
        cb(new Error('Only images are allowed!'));
    }
};

module.exports = multer({
    storage: multerStorage,
    fileFilter: multerFilter,
});
