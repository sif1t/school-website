const mongoose = require('mongoose');
require('dotenv').config();

// Define MongoDB connection options
const mongoOptions = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 10000, // Increase timeout to 10 seconds
    connectTimeoutMS: 10000 // Connection timeout
};

const connectDB = async (retryCount = 0, maxRetries = 3) => {
    try {
        // Construct MongoDB connection URL
        const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/school_admissions';

        console.log(`MongoDB URI: ${mongoURI}`);
        console.log('Attempting to connect to MongoDB...');
        const conn = await mongoose.connect(mongoURI, mongoOptions);

        console.log(`MongoDB Connected: ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`);

        // Event handlers for the MongoDB connection
        mongoose.connection.on('error', err => {
            console.error('MongoDB connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.warn('MongoDB disconnected');
            // Try to reconnect if disconnected
            setTimeout(() => {
                console.log('Attempting to reconnect to MongoDB...');
                connectDB();
            }, 5000);
        });

        // Handle application termination
        process.on('SIGINT', async () => {
            await mongoose.connection.close();
            console.log('MongoDB connection closed due to app termination');
            process.exit(0);
        });

        return conn;
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);

        if (retryCount < maxRetries) {
            console.log(`Retrying connection (${retryCount + 1}/${maxRetries}) in 5 seconds...`);
            await new Promise(resolve => setTimeout(resolve, 5000));
            return connectDB(retryCount + 1, maxRetries);
        }

        console.error('Failed to connect to MongoDB after maximum retries.');
        console.error('Please check that:');
        console.error('1. MongoDB is installed and running on your system');
        console.error('2. Your MONGO_URI in .env file is correct');
        console.error('3. There are no firewall or network issues blocking the connection');
        console.error('4. If using MongoDB Atlas, check that your IP address is whitelisted');

        process.exit(1);
    }
};

module.exports = connectDB;