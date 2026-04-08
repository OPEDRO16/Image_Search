// Add an event listener to the 'exportButton' for the 'click' event
document.getElementById('exportButton').addEventListener('click', e => {
    console.log('Exporting LocalStorage contents to a JSON file.'); // Log a message indicating the export process
    exportLocalStorageToJSON('localstorage.json'); // Call the function to export LocalStorage to a JSON file with the specified filename
});

// Get the input element for file import
const inputElement = document.getElementById('fileImport');
inputElement.type = 'file'; // Set the input type to 'file' to allow file selection
inputElement.accept = '.json'; // Restrict file selection to JSON files only

// Add an event listener to the input element for the 'change' event
inputElement.addEventListener('change', e => {
    console.log('Importing LocalStorage contents from a JSON file.'); // Log a message indicating the import process
    importLocalStorageFromJSON(inputElement); // Call the function to import LocalStorage data from the selected JSON file
});
