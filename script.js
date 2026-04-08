// Import required modules
import { HealthData } from './health-data.js';
import { renderHealthData } from './render-health-data.js';

// Get the button element
const button = document.querySelector('button');

// Add an event listener to the button
button.addEventListener('click', async () => {
    try {
        // Get the health data from the API
        const healthData = await HealthData.getHealthData();

        // Render the health data
        renderHealthData(healthData);
    } catch (error) {
        console.error(error);
    }
});