process.on('uncaughtException', function (err) {
    console.log('Uncaught Exception😒\n' + err.stack);
    process.exit(1);
});

const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });

const app = require('./app');
const mongoose = require('mongoose');

const db = process.env.DATABASE.replace(
    '<db_password>',
    process.env.DATABASE_PASSWORD
);

mongoose.connect(db).then((con) => {
    // console.log(con.connections);
    console.log('Database connection succeeded😊');
});

const port = process.env.PORT;
const server = app.listen(port, () => {
    console.log(`App running on port ${port}...`);
});

process.on('unhandledRejection', (err) => {
    console.log('Unhandled Rejection💀\n' + err.stack);
    console.log('Shutting down....');
    server.close(() => {
        process.exit(1);
    });
});
