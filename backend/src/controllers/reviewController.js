const Review = require('./../models/reviewModel');
const handlerFactory = require('./handlerFactory');

const AppError = require('./../utils/appError');
const catchAsync = require('./../utils/catchAsync');

// Middleware to allow nested routes
exports.setTourUserIds = async (req, res, next) => {
    if (!req.body.tour) req.body.tour = req.params.tourId;
    if (!req.body.user) req.body.user = req.user.id;
    next();
};

exports.getAllReviews = handlerFactory.getAll(Review);
exports.getReview = handlerFactory.getOne(Review);
exports.createReview = handlerFactory.createOne(Review);
exports.updateReview = handlerFactory.updateOne(Review);
exports.deleteReview = handlerFactory.deleteOne(Review);
