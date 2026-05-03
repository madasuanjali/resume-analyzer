// script.js

function analyzeResume() {
    let text = document.getElementById("resume").value.toLowerCase();

    let skills = ["html", "css", "javascript", "node", "react", "java", "python", "sql"];

    let detected = [];
    let missing = [];
    let score = 0;

    // check skills
    skills.forEach(skill => {
        if (text.includes(skill)) {
            detected.push(skill);
            score += 10;
        } else {
            missing.push(skill);
        }
    });

    // suggested roles
    let roles = [];

    if (text.includes("html") || text.includes("css") || text.includes("javascript")) {
        roles.push("Frontend Developer");
    }
    if (text.includes("node") || text.includes("express")) {
        roles.push("Backend Developer");
    }
    if (text.includes("python") || text.includes("sql")) {
        roles.push("Data Analyst");
    }
    if (text.includes("java")) {
        roles.push("Java Developer");
    }

    // show score
    document.getElementById("score").innerText = score;

    // show detected skills
    document.getElementById("skills").innerHTML =
        detected.map(s => `<li>${s}</li>`).join("");

    // show missing skills
    document.getElementById("missing").innerHTML =
        missing.map(s => `<li>${s}</li>`).join("");

    // show roles
    document.getElementById("roles").innerHTML =
        roles.length ? roles.map(r => `<li>${r}</li>`).join("") : "<li>No role matched</li>";
}