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

function getPropertyDetails(request, sender, sendResponse) {
    console.log("Scraping content");
    var street = extractStreet();
    var postcode = extractPostcode();
    var size = extractSize();
    var result = {
        postcode: postcode,
        street: street,
        size: size
    }
    console.log("Result", result);
    return sendResponse(result);
}

function extractStreet() {
    var nodes = document.getElementsByClassName("h-md-4 h5 text-muted");
    var addressTokens = nodes[0].innerText.split(",");
    var addressFirstLineTokens = addressTokens[0].split(" ");
    var street = "";
    for (token of addressFirstLineTokens) {
        if (isNaN(token.charAt(0))) {
            street = street.concat(token, " ");
        } else {
            break;
        };
    };
    street = street.trim();
    return street;
}

function extractPostcode() {
    var nodes = document.getElementsByClassName("h-md-4 h5 text-muted");
    var postcode = nodes[0].innerText.match(/\d{4}/)[0];
    return postcode;
}

function extractSize() {
    var nodes = document.getElementsByTagName("use");
    var size = "";
    for (node of nodes) {
        if (node.getAttribute('xlink:href') === "#icon-square") {
            size = node.parentNode.nextSibling.innerText.split(" ")[1];
            break;
        };        
    };
    return size;
}