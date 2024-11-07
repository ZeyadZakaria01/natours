const mongoose = require('mongoose');
const slugify = require('slugify');
// const validator = require('validator');

const tourSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'A tour must have a name'],
            unique: true,
            trim: true,
            maxlength: [
                40,
                'A tour name must have less or equal than 40 characters',
            ],
            minlength: [
                10,
                'A tour name must have more or equal than 10 characters',
            ],
            // validate: [validator.isAlpha, 'Tour name must only contain characters']
        },
        slug: { type: String },
        duration: {
            type: Number,
            required: [true, 'A tour must have a duration'],
        },
        maxGroupSize: {
            type: Number,
            required: [true, 'A tour must have a group size'],
        },
        difficulty: {
            type: String,
            required: [true, 'A tour must have a difficulty'],
        },
        ratingsAverage: {
            type: Number,
            default: 4.5,
            min: [1, 'Rating must be above 1.0'],
            max: [5, 'Rating must be below 5.0'],
            set: (val) => Math.round(val * 10) / 10, // 4.66, 46.6, 47, 4.7
        },
        ratingsQuantity: {
            type: Number,
            default: 0,
        },
        price: {
            type: Number,
            required: [true, 'A tour mush have a price'],
        },
        priceDiscount: {
            type: Number,
            validate: {
                validator: function (val) {
                    // This only points to current doc on NEW document creation
                    return val < this.price;
                },
                message:
                    'Discount price ({VALUE}) should be below regular price',
            },
        },
        summary: {
            type: String,
            trim: true,
            required: [true, 'A tour must have a summary'],
        },
        description: {
            type: String,
            trim: true,
        },
        imageCover: {
            type: String,
            required: [true, 'A tour must have an image cover'],
        },
        images: [String],
        createdAt: {
            type: Date,
            default: Date.now(),
            select: false,
        },
        startDates: [Date],
        secretTour: {
            type: Boolean,
            default: false,
        },
        startLocation: {
            type: {
                type: String,
                default: 'Point',
                enum: ['Point'],
            },
            coordinates: [Number],
            address: String,
            description: String,
        },
        locations: [
            {
                type: {
                    type: String,
                    default: 'Point',
                    enum: ['Point'],
                },
                coordinates: [Number],
                address: String,
                description: String,
                day: Number,
            },
        ],
        guides: [
            {
                type: mongoose.Schema.ObjectId,
                ref: 'User',
            },
        ],
    },
    {
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

/* ------------------------------ Index Options ----------------------------- */
tourSchema.index({ price: 1, ratingsAverage: -1 });
tourSchema.index({ slug: 1 });
tourSchema.index({ startLocation: '2dsphere' });

/* ---------------------------- Virtual Propertie --------------------------- */
tourSchema.virtual('durationWeeks').get(function () {
    return this.duration / 7;
});

tourSchema.virtual('reviews', {
    ref: 'Review',
    localField: '_id',
    foreignField: 'tour',
});

/* --------------------------- Document Middleware -------------------------- */
tourSchema.pre('save', function (next) {
    // create() and save() hooks only - no update()
    this.slug = slugify(this.name, { lower: true });
    next();
});

/* ---------------------------- Query Middleware ---------------------------- */
tourSchema.pre(/^find/, function (next) {
    this.find({ secretTour: { $ne: true } });
    this.startTime = Date.now();
    next();
});

tourSchema.pre(/^find/, function (next) {
    this.populate({ path: 'guides', select: '-__v -passwordChangedAt' });
    next();
});

tourSchema.post(/^find/, function (docs, next) {
    console.log(`Query took ${Date.now() - this.startTime} milliseconds!`);
    next();
});

/* ------------------------- Aggregation Middleware ------------------------- */
tourSchema.pre('aggregate', function (next) {
    const pipeline = this.pipeline();
    if (pipeline.length > 0 && pipeline[0].$geoNear) {
        // If $geoNear is the first stage, add $match after it
        pipeline.splice(1, 0, {
            $match: {
                secretTour: { $ne: true },
            },
        });
    } else {
        // Otherwise, add $match as the first stage
        pipeline.unshift({
            $match: {
                secretTour: { $ne: true },
            },
        });
    }
    next();
});

const Tour = mongoose.model('Tour', tourSchema);

module.exports = Tour;
