// listen for checkForWord request, call getTags which includes callback to sendResponse
console.log("Registering listener in content script"); 
chrome.runtime.onMessage.addListener(  
    function (request, sender, sendResponse) {
        if (request.action === "getPropertyDetails") {
            getPropertyDetails(request, sender, sendResponse);
            // this is required to use sendResponse asynchronously
            return true;
        }
    }
);
//Returns the index of the first instance of the desired word on the page.
function getPropertyDetails(request, sender, sendResponse){
    console.log("Scraping content"); 
    var nodes = document.getElementsByClassName("h-md-4 h5 text-muted");
    //return sendResponse(nodes[0].innerHTML);
    return sendResponse(5000);
}