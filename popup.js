chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        console.log("Sending message to content script"); 
        chrome.tabs.sendMessage(tabs[0].id, { action: "getPropertyDetails" }, function (response) {
            showResults(response);
        });
    });

function showResults(results) {
    console.log("Showing results"); 
    var resultsElement = document.getElementById("estimate");
    resultsElement.innerText = results.postcode.concat(results.street, results.size);
}