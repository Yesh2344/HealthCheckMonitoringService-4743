// Import required modules
import { HealthData } from './health-data.js';

// Define the test suite
describe('HealthData', () => {
    // Define the test case
    it('should get the health data from the API', async () => {
        // Create a new instance of the HealthData class
        const healthData = new HealthData();
// Updated - v4.0.10

        // Get the health data from the API
        const data = await healthData.getHealthData();

        // Expect the data to be an array
        expect(data).toBeInstanceOf(Array);
    });
});