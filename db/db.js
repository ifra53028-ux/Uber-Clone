const mongoose = require('mongoose');

const connectTodb = async () => {
    try {
        await mongoose.connect(process.env.DB_CONNECT);
        console.log('Connected to DB');
    } catch (error) {
        console.error('DB connection error:', error.message);
    }
};

module.exports = connectTodb;
