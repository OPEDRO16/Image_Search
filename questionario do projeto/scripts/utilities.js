/**
 * Converts all items in LocalStorage to an object.
 * @returns {Object} An object representing all key-value pairs in LocalStorage.
 */
function convertLocalStorageToObject() {
    const localStorageData = {}; // Initialize an empty object to hold LocalStorage data.

    // Loop through all items in LocalStorage
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i); // Get the key at the current index.
        const value = localStorage.getItem(key); // Get the value associated with the key.

        // Parse the value if it's valid JSON
        try {
            localStorageData[key] = JSON.parse(value); // Attempt to parse the value as JSON.
        } catch (e) {
            localStorageData[key] = value; // If parsing fails, store the raw value.
        }
    }

    return localStorageData; // Return the object containing LocalStorage data.
}

/**
 * Exports LocalStorage data to a JSON file and triggers a download.
 * @param {string} [filename='localStorageData.json'] - The name of the file to download.
 */
function exportLocalStorageToJSON(filename) {
    // Convert the LocalStorage data to a JSON string
    const jsonData = JSON.stringify(convertLocalStorageToObject(), null, 2); // Pretty-print JSON with 2 spaces.

    // Create a Blob containing the JSON data
    const blob = new Blob([jsonData], { type: 'application/json' }); // Create a Blob object with JSON content.

    // Create a download link
    const link = document.createElement('a'); // Create an anchor element.
    link.href = URL.createObjectURL(blob); // Create a URL for the Blob object.
    link.download = filename || 'localStorageData.json'; // Set the download filename.

    // Trigger a click event to download the file
    link.click(); // Simulate a click to start the download.
}

/**
 * Imports LocalStorage data from a JSON file.
 * @param {HTMLInputElement} inputElement - The file input element from which to read the JSON file.
 */
function importLocalStorageFromJSON(inputElement) {
    const file = inputElement.files[0]; // Get the selected file from the input element.
    if (!file) {
        alert('Please select a JSON file.'); // Alert if no file is selected.
        return; // Exit the function if no file is selected.
    }

    const reader = new FileReader(); // Create a new FileReader object.

    // Event handler for when the file is read
    reader.onload = function (event) {
        try {
            const jsonString = event.target.result; // Get the result of the read operation.
            const data = JSON.parse(jsonString); // Parse the JSON string into an object.

            // Clear existing LocalStorage data
            localStorage.clear(); // Clear all existing data in LocalStorage.

            // Restore data from the JSON object
            for (const key in data) {
                const value = data[key]; // Get the value associated with the key.
                if (typeof value === 'object' && value !== null) {
                    // If the value is an object, store it as a string
                    localStorage.setItem(key, JSON.stringify(value)); // Stringify and store the object in LocalStorage.
                } else {
                    // Otherwise, store it as-is
                    localStorage.setItem(key, value); // Store the value directly.
                }
            }
            alert('LocalStorage data restored successfully.'); // Notify user of successful restoration.
        } catch (error) {
            alert('Error restoring LocalStorage data. Make sure the selected file is a valid JSON file.'); // Alert if there's an error during restoration.
        }
    };

    reader.readAsText(file); // Read the file as text.
}
