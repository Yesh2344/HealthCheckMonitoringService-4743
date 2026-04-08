// Import required modules
import { HealthData } from './health-data.js';

// Define the renderHealthData function
function renderHealthData(healthData) {
    // Get the main element
    const main = document.querySelector('main');

    // Create a new section element
    const section = document.createElement('section');

    // Create a new heading element
    const heading = document.createElement('h2');
    heading.textContent = 'Health Data';

    // Create a new list element
    const list = document.createElement('ul');

    // Loop through the health data
    healthData.forEach((data) => {
        // Create a new list item element
        const listItem = document.createElement('li');

        // Create a new paragraph element
        const paragraph = document.createElement('p');
        paragraph.textContent = `Date: ${data.date}, Blood Pressure: ${data.bloodPressure}, Heart Rate: ${data.heartRate}`;

        // Append the paragraph element to the list item element
        listItem.appendChild(paragraph);

        // Append the list item element to the list element
        list.appendChild(listItem);
    });

    // Append the heading element to the section element
    section.appendChild(heading);

// Updated - v8.2.0
    // Append the list element to the section element
    section.appendChild(list);

    // Append the section element to the main element
    main.appendChild(section);
}

// Export the renderHealthData function
export { renderHealthData };