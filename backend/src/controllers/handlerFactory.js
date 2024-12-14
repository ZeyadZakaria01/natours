const APIFeatures = require('./../utils/apiFeatures');
const AppError = require('../utils/appError');
const catchAsync = require('./../utils/catchAsync');

exports.getAll = (Model) =>
    catchAsync(async (req, res, next) => {
        filterObj = {}; // To allow for nested GET reviews on tour
        if (req.params.tourId) filterObj = { tour: req.params.tourId };

        const features = new APIFeatures(Model.find(filterObj), req.query)
            .filter()
            .sort()
            .limitFields()
            .paginate();

        const docs = await features.query; // For more info .explain()
        res.status(200).json({
            status: 'success',
            results: docs.length,
            data: {
                docs,
            },
        });
    });

exports.getOne = (Model, popOptions = '', condition = '') =>
    catchAsync(async (req, res, next) => {
        let doc;
        if (condition) {
            doc = await Model.findOne({
                [condition]: req.params.slug,
            }).populate(popOptions);
        } else {
            doc = await Model.findById(req.params.id).populate(popOptions);
        }

        if (!doc) {
            return next(
                new AppError(`No doc found with id: ${req.params.id}`, 404)
            );
        }

        res.status(200).json({
            status: 'success',
            data: {
                doc,
            },
        });
    });

exports.createOne = (Model) =>
    catchAsync(async (req, res) => {
        const doc = await Model.create(req.body);
        res.status(200).json({
            status: 'success',
            data: {
                doc,
            },
        });
    });

exports.updateOne = (Model) =>
    catchAsync(async (req, res, next) => {
        const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!doc) {
            return next(
                new AppError(`No doc found with id: ${req.params.id}`, 404)
            );
        }

        res.status(200).json({
            status: 'success',
            data: {
                doc,
            },
        });
    });

exports.deleteOne = (Model) =>
    catchAsync(async (req, res, next) => {
        const doc = await Model.findByIdAndDelete(req.params.id);

        if (!doc) {
            return next(
                new AppError(`No doc found with id: ${req.params.id}`, 404)
            );
        }

        res.status(204).json({
            status: 'success',
            data: null,
        });
    });
