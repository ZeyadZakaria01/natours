const express = require('express');
const userController = require('./../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

/* -------------------------- Authentication Routes ------------------------- */
router.post('/signup', authMiddleware.signup);
router.post('/login', authMiddleware.login);
router.get('/logout', authMiddleware.logout);
router.post('/forgotPassword', authMiddleware.forgotPassword);
router.patch('/resetPassword/:token', authMiddleware.resetPassword);

/* ----------------------------- User Routes ----------------------------- */

router.use(authMiddleware.protect);

router.patch('/updatePassword', authMiddleware.updatePassword);
router.get('/me', userController.getMe, userController.getUser);
router.patch(
    '/updateMe',
    userController.uploadUserPhoto,
    userController.resizeUserPhoto,
    userController.updateMe
);
router.delete('/deleteMe', userController.deleteMe);

/* ----------------------------- Admin Routes ----------------------------- */

router.use(authMiddleware.restrictTo('admin'));

router
    .route('/')
    .get(userController.getAllUsers)
    .post(userController.createUser);
router
    .route('/:id')
    .get(userController.getUser)
    .patch(userController.updateUser)
    .delete(userController.deleteUser);

module.exports = router;
