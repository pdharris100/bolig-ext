/* document.addEventListener("DOMContentLoaded", function(event) {
    var resultsButton = document.getElementById("getResults");
    resultsButton.onclick = getResults();
}); */

    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        chrome.tabs.executeScript({
            file: "content.js"
          });
        console.log("Sending message to content script"); 
        chrome.tabs.sendMessage(tabs[0].id, { action: "getPropertyDetails" }, function (response) {
            showResults(response);
        });
    });


function showResults(results) {
    console.log("Showing results"); 
    var resultsElement = document.getElementById("estimate");
    resultsElement.innerText = results;
}