const AppError = require('./../utils/appError');

const handleCastErrorDB = (err) => {
    const message = `Invalid ${err.path}: ${err.value}`;
    return new AppError(message, 400);
};

const handleDuplicateFieldsDB = (err) => {
    const key = Object.keys(err.keyValue)[0];
    const message = `This ${key} is already taken. Please use another ${key}!`;
    return new AppError(message, 400);
};

const handleValidationErrorDB = (err) => {
    const errors = Object.values(err.errors).map((el) => el.message);

    const message = `Invalid input data. ${errors.join('. ')}`;
    return new AppError(message, 400);
};

const sendErrorProd = (err, res) => {
    if (err.isOperational) {
        res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
        });
    } else {
        console.log(`Error😒\n ${err}`);
        res.status(err.statusCode).json({
            status: 'error',
            message: 'Something went wrong☹️',
        });
    }
};

const sendErrorDev = (err, res) => {
    res.status(err.statusCode).json({
        status: err.status,
        error: err,
        message: err.message,
        stack: err.stack,
    });
};

module.exports = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (process.env.NODE_ENV == 'development') {
        sendErrorDev(err, res);
    } else {
        if (err.name == 'CastError') {
            err = handleCastErrorDB(err);
        } else if (err.code == 11000) {
            err = handleDuplicateFieldsDB(err);
        } else if (err.name == 'ValidationError') {
            err = handleValidationErrorDB(err);
        }
        sendErrorProd(err, res);
    }
};
