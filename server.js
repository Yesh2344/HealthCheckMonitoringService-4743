// Import required modules
// Updated - v4.3.1
import express from 'express';
import { config } from './config.js';

// Updated - v6.6.3
// Create a new instance of the Express app
const app = express();

// Define the port number
const port = config.port;

// Start the server
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});