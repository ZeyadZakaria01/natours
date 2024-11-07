const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });

const fs = require('fs');
const mongoose = require('mongoose');

const Tour = require('../../models/tourModel');
const User = require('../../models/userModel');
const Review = require('../../models/reviewModel');

const db = process.env.DATABASE.replace(
    '<db_password>',
    process.env.DATABASE_PASSWORD
);

mongoose.connect(db).then((con) => {
    console.log('Database connection succeeded😊');
});

const tours = JSON.parse(
    fs.readFileSync(`${__dirname}/tours.json`, 'utf-8', (err) => {
        console.log(err);
    })
);
const users = JSON.parse(
    fs.readFileSync(`${__dirname}/users.json`, 'utf-8', (err) => {
        console.log(err);
    })
);
const reviews = JSON.parse(
    fs.readFileSync(`${__dirname}/reviews.json`, 'utf-8', (err) => {
        console.log(err);
    })
);

const importData = async () => {
    try {
        await Tour.create(tours);
        await User.create(users, { validateBeforeSave: false });
        await Review.create(reviews);
        console.log('Data successfully loaded 👋');
    } catch (err) {
        console.log(err);
    }
    process.exit();
};

const deleteData = async () => {
    try {
        await Tour.deleteMany();
        await User.deleteMany();
        await Review.deleteMany();
        console.log('Data successfully deleted ✌️');
    } catch (err) {
        console.log(err);
    }
    process.exit();
};

if (process.argv[2] == '--import') {
    console.log('Importing data....');
    importData();
} else if (process.argv[2] == '--delete') {
    console.log('Deleting data....');
    deleteData();
} else {
    console.log('Please Enter a valid argument 😡');
    process.exit();
}
