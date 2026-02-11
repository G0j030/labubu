const trafficFactors = [
    { text: "🚦 Moderate traffic detected", time: 4 },
    { text: "🚗 Smooth traffic flow", time: 0 },
    { text: "🚙 Unexpected congestion", time: 6 }
];

const humanFactors = [
    { text: "☕ Quick chai break", time: 3 },
    { text: "🚽 Washroom stop", time: 4 },
    { text: "😎 No distractions", time: 0 }
];

const weatherFactors = [
    { text: "🌧 Light rain", time: 3 },
    { text: "☀ Clear weather", time: 0 },
    { text: "🌫 Foggy visibility", time: 5 }
];

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function calculateETA() {
    const baseETA = Math.floor(Math.random() * 10) + 8; // 8–18 min
    document.getElementById("initialETA").innerText = "Initial ETA: " + baseETA + " min";
    document.getElementById("analysisText").innerHTML = "";
    document.getElementById("finalETA").innerText = "";

    const progressBar = document.getElementById("progressBar");
    progressBar.style.width = "0%";

    // Animate progress bar
    setTimeout(() => {
        progressBar.style.width = "100%";
    }, 100);

    // Pick random factors
    const traffic = pickRandom(trafficFactors);
    const human = pickRandom(humanFactors);
    const weather = pickRandom(weatherFactors);

    const totalDelay = traffic.time + human.time + weather.time;
    const finalTime = baseETA + totalDelay;

    // Simulate "thinking"
    let dots = 0;
    const dotsEl = document.createElement("span");
    document.getElementById("analysisText").innerHTML = "🤖 Analyzing route patterns";
    document.getElementById("analysisText").appendChild(dotsEl);

    const dotInterval = setInterval(() => {
        dots = (dots + 1) % 4;
        dotsEl.innerText = ".".repeat(dots);
    }, 500);

    setTimeout(() => {
        clearInterval(dotInterval);
        document.getElementById("analysisText").innerHTML =
            traffic.text + " (+" + traffic.time + " min)<br>" +
            human.text + " (+" + human.time + " min)<br>" +
            weather.text + " (+" + weather.time + " min)";
    }, 2000);

    setTimeout(() => {
        document.getElementById("finalETA").innerText = "📍 Predicted Arrival: " + finalTime + " min";
    }, 3500);
}

// Run on load
calculateETA();
