chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    console.log("Sending message to content script");
    chrome.tabs.sendMessage(tabs[0].id, { action: "getPropertyDetails" }, function (propertyDetails) {
        console.log("Property", propertyDetails);
        var estimateObj = callEstimatorService(propertyDetails);
        var value = calculateValue(propertyDetails, estimateObj);
        console.log("Value", value);
        showEstimate(propertyDetails, value);
        generateChart(estimateObj);
    });
});

function callEstimatorService(propertyDetails) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", encodeURI("https://estimatorservice.azurewebsites.net/estimate?"
        .concat('postcode=', propertyDetails.postcode, '&street=', propertyDetails.street)), false);
    xhr.send();
    var obj = JSON.parse(xhr.responseText);
    console.log("Obj", obj);
    return obj;    
}

function calculateValue(propertyDetails, estimateObj) {
    var sqmPrice = parseInt(estimateObj.price);
    console.log("sqmPrice", sqmPrice);
    var size = parseInt(propertyDetails.size);
    console.log("size", size);
    return sqmPrice * size;
}

function showEstimate(propertyDetails, estimate) {
    console.log("Showing results");
    //var streetElement = document.getElementById("street");
    //streetElement.innerText = propertyDetails.street;
    var resultsElement = document.getElementById("estimate");
    resultsElement.innerText = estimate.toLocaleString().concat(" kr");
}

function generateChart(estimateObj) {
     // this.chart.destroy()
  
    var chart = new Chart(document.getElementById('scatter'), {
      type: 'line',
      data: {
        datasets: [{
          label: 'Sales price per square metre',
          type: 'scatter',
          fill: false,
          data: enrichData(estimateObj.salesHistory),
          backgroundColor: "rgba(56, 128, 255, .7)",
          borderColor: "transparent"
        },
        {
          label: 'Trend',
          type: 'line',
          fill: false,
          data: enrichData(estimateObj.trend),
          backgroundColor: "rgba(218,83,79, .7)",
          borderColor: "rgba(218,83,79, .7)",
        }]
      },
      options: {
        legend: {
          display: false,
          labels: {
            padding: 30,
            usePointStyle: true
          }
        },
        scales: {
          yAxes: [{
            ticks: {
              callback: function (value, index, values) {
                //return value.toLocaleString();
                if (value==0) return 0;
                return (value/1000) + "K";
              },
              beginAtZero: true,
              max: 100000
            },
            scaleLabel: {
              display: true,
              labelString: 'kr/m2',
              padding: 0
            }
          }],
          xAxes: [{
            type: 'time',
            position: 'bottom',
            time: {
              unit: 'year',
              stepSize: 2,
              max: new Date().getTime()
            }
          }]
        }
      }
    })

    function enrichData(salesHistory) {
        var result = [];
        for (let index = 0; index < salesHistory.length; index++) {
          var element = { x: salesHistory[index][0], y: salesHistory[index][1] };
          result.push(element);
        }
        return result;
      }
  }


