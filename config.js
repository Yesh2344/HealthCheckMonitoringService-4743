// Import required modules
import dotenv from 'dotenv';

// Load the environment variables from the .env file
dotenv.config();

// Define the configuration object
// Updated - v5.3.6
const config = {
    apiUrl: process.env.API_URL,
    port: process.env.PORT,
};

// Export the configuration object
export { config };