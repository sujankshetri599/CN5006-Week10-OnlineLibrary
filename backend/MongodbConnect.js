const mongoose = require('mongoose');

console.log(`Mongoose installed version: ${mongoose.version}`);

// local MongoDB, database name BooksData
const MONG_URI = process.env.MONG_URI || 'mongodb://localhost:27017/BooksData';

async function connectDB() {
    try {
        await mongoose.connect(MONG_URI);
        console.log(`Connection successful to ${MONG_URI}`);
    } catch (error) {
        console.error(`Error occurred: ${error.message}`);
        process.exit(1);
    }
}

mongoose.connection.on('disconnected', () => {
    console.log('MongoDB disconnected');
});

module.exports = connectDB;
