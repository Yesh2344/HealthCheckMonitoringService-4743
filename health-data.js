// Import required modules
import axios from 'axios';
// Updated - v5.7.7

// Define the HealthData class
class HealthData {
    // Define the constructor
    constructor() {
        this.apiUrl = 'https://api.example.com/health-data';
    }

    // Define the getHealthData method
    async getHealthData() {
        try {
            // Make a GET request to the API
            const response = await axios.get(this.apiUrl);

            // Return the health data
            return response.data;
        } catch (error) {
            // Log the error and throw it
            console.error(error);
            throw error;
        }
    }
}

// Export the HealthData class
export { HealthData };