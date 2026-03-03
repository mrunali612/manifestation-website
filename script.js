// Start button
function startApp() {
    window.location.href = "goal.html";
}

// Save Goal
function saveGoal() {
    const goal = document.getElementById("goalInput").value;
    const type = document.getElementById("goalType").value;

    localStorage.setItem("goal", goal);
    localStorage.setItem("type", type);

    window.location.href = "roadmap.html";
}

// Roadmap Auto Generate
window.onload = function () {

    const roadmapDiv = document.getElementById("roadmap");

    if (roadmapDiv) {

        let type = localStorage.getItem("type");
        const goal = localStorage.getItem("goal");

        const roadmapData = {
            exam: [
                "Understand syllabus",
                "Make timetable",
                "Daily revision",
                "Mock tests",
                "Improve weak areas"
            ],
            fitness: [
                "Workout plan",
                "Balanced diet",
                "Track calories",
                "Weekly review",
                "Stay consistent"
            ],
            business: [
                "Market research",
                "Business plan",
                "Build product",
                "Marketing",
                "Scale gradually"
            ],
            skincare: [
                "Identify skin type",
                "Cleanse & moisturize",
                "Use sunscreen",
                "Weekly exfoliation",
                "Track glow progress"
            ],
            haircare: [
                "Identify hair type",
                "Weekly oil massage",
                "Use suitable shampoo",
                "Avoid heat styling",
                "Healthy diet"
            ]
        };

        let steps = roadmapData[type] || ["Define goal", "Break steps", "Take action"];

        roadmapDiv.innerHTML = `<h3>${goal}</h3>`;

        steps.forEach((step, index) => {
            roadmapDiv.innerHTML +=
                `<p class="roadmap-step" style="animation-delay:${index * 0.2}s">${step}</p>`;
        });
    }

    // Load saved progress
    const savedProgress = localStorage.getItem("progress");
    const progressBar = document.getElementById("progressBar");
    if (progressBar && savedProgress) {
        progressBar.style.width = savedProgress + "%";
    }
};

// Go to progress
function goToProgress() {
    window.location.href = "progress.html";
}

// Save Progress
function saveProgress() {
    const value = document.getElementById("progressInput").value;
    const progressBar = document.getElementById("progressBar");
    const message = document.getElementById("progressMessage");

    progressBar.style.width = value + "%";
    localStorage.setItem("progress", value);

    if (value < 50) {
        message.innerText = "Keep pushing 💪 You need to work harder!";
    } else if (value < 100) {
        message.innerText = "Great progress! Almost there 🚀";
    } else {
        message.innerText = "Amazing! Goal Completed 🎉";
        setTimeout(() => {
            window.location.href = "finish.html";
        }, 2000);
    }
}

// Feeling Analysis
function analyzeFeeling() {

    const input = document.getElementById("feelingInput").value.toLowerCase();
    const message = document.getElementById("feelingMessage");

    let category = "";
    let emotionText = "";

    if (input.includes("happy") || input.includes("proud") || input.includes("excited")) {
        category = "positive";
        emotionText = "Positive Energy 🌟";
    }
    else if (input.includes("stress") || input.includes("anxious") || input.includes("worried")) {
        category = "stress";
        emotionText = "Stress Detected ⚡";
    }
    else if (input.includes("low") || input.includes("sad") || input.includes("demotivated")) {
        category = "low";
        emotionText = "Emotional Low 💙";
    }
    else {
        category = "neutral";
        emotionText = "Neutral State 🤔";
    }

    message.innerHTML = `<h3>${emotionText}</h3>`;

    // SAVE TO LOCAL STORAGE
    let history = JSON.parse(localStorage.getItem("emotionHistory")) || [];

    history.push({
        mood: category,
        text: input,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("emotionHistory", JSON.stringify(history));
}
// Load Dashboard Stats
window.addEventListener("load", function () {

    const statsDiv = document.getElementById("stats");
    if (!statsDiv) return;

    let history = JSON.parse(localStorage.getItem("emotionHistory")) || [];

    let positive = 0;
    let stress = 0;
    let low = 0;
    let neutral = 0;

    history.forEach(entry => {
        if (entry.mood === "positive") positive++;
        else if (entry.mood === "stress") stress++;
        else if (entry.mood === "low") low++;
        else neutral++;
    });

    const total = history.length;

    statsDiv.innerHTML = `
        <p><strong>Total Entries:</strong> ${total}</p>
        <p>Positive: ${positive}</p>
        <p>Stress: ${stress}</p>
        <p>Low: ${low}</p>
        <p>Neutral: ${neutral}</p>
    `;
});
function goToDashboard() {
    window.location.href = "dashboard.html";
}

function goBack() {
    window.history.back();
}