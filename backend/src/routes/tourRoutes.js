const express = require('express');
const tourController = require('./../controllers/tourController');
const authMiddleware = require('../middlewares/authMiddleware');
const reviewRouter = require('./reviewRoutes');

const router = express.Router();
// router.param('id', tourController.checkId);

/* ----------------------- Tours/Reviews GET and POST ----------------------- */
router.use('/:tourId/reviews', reviewRouter);

/* ------------------------------ Useful Routes ----------------------------- */
router
    .route('/top-3-cheap')
    .get(tourController.aliasTopTours, tourController.getAllTours);

router.route('/tour-stats').get(tourController.getTourStats);
router
    .route('/monthly-plan/:year')
    .get(
        authMiddleware.protect,
        authMiddleware.restrictTo('admin', 'lead-guide', 'guide'),
        tourController.getMonthlyPlan
    );

router
    .route('/tours-within/:distance/center/:latlng/unit/:unit')
    .get(tourController.getToursWithin);

router.route('/distances/:latlng/unit/:unit').get(tourController.getDistances);

/* ----------------------------- CRUD Operations ---------------------------- */
router
    .route('/')
    .get(tourController.getAllTours)
    .post(
        authMiddleware.protect,
        authMiddleware.restrictTo('admin', 'lead-guide'),
        tourController.createTour
    );

router
    .route('/:id')
    .get(tourController.getTour)
    .patch(
        authMiddleware.protect,
        authMiddleware.restrictTo('admin', 'lead-guide'),
        tourController.uploadTourImages,
        tourController.resizeTourImages,
        tourController.updateTour
    )
    .delete(
        authMiddleware.protect,
        authMiddleware.restrictTo('admin', 'lead-guide'),
        tourController.deleteTour
    );

router.route('/slug/:slug').get(tourController.getTourBySlug);

module.exports = router;
