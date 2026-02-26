function analyzeHealth() {

    // ===== INPUTS =====
    let temp = parseFloat(document.getElementById("temp").value) || 0;
    let bp = parseFloat(document.getElementById("bp").value) || 0;
    let sugar = parseFloat(document.getElementById("sugar").value) || 0;

    let cough = document.getElementById("cough").checked;
    let cold = document.getElementById("cold").checked;
    let bodyPain = document.getElementById("bodyPain").checked;
    let fatigue = document.getElementById("fatigue").checked;
    let yellowEyes = document.getElementById("yellowEyes").checked;
    let headache = document.getElementById("headache").checked;
    let vomiting = document.getElementById("vomiting").checked;
    let lossAppetite = document.getElementById("lossAppetite").checked;

    // ===== DISEASE SCORE OBJECT =====
    let diseases = {
        "Flu / Viral Fever": 0,
        "Common Cold": 0,
        "Typhoid": 0,
        "Jaundice": 0,
        "Bacterial Infection": 0
    };

    // ===== SCORING LOGIC =====

    // Flu
    if (temp >= 100) diseases["Flu / Viral Fever"] += 2;
    if (cough) diseases["Flu / Viral Fever"] += 2;
    if (cold) diseases["Flu / Viral Fever"] += 1;
    if (bodyPain) diseases["Flu / Viral Fever"] += 1;
    if (fatigue) diseases["Flu / Viral Fever"] += 1;

    // Common Cold
    if (cold) diseases["Common Cold"] += 3;
    if (cough) diseases["Common Cold"] += 2;
    if (temp < 100 && temp > 0) diseases["Common Cold"] += 1;

    // Typhoid
    if (temp >= 102) diseases["Typhoid"] += 3;
    if (headache) diseases["Typhoid"] += 2;
    if (lossAppetite) diseases["Typhoid"] += 2;
    if (vomiting) diseases["Typhoid"] += 2;
    if (fatigue) diseases["Typhoid"] += 1;

    // Jaundice
    if (yellowEyes) diseases["Jaundice"] += 4;
    if (fatigue) diseases["Jaundice"] += 2;
    if (lossAppetite) diseases["Jaundice"] += 1;

    // Bacterial Infection
    if (temp >= 101) diseases["Bacterial Infection"] += 2;
    if (bodyPain) diseases["Bacterial Infection"] += 1;
    if (fatigue) diseases["Bacterial Infection"] += 1;

    // BP Impact
    if (bp > 140) diseases["Bacterial Infection"] += 1;
    if (bp > 160) diseases["Bacterial Infection"] += 2;

    // Sugar Impact
    if (sugar > 180) diseases["Bacterial Infection"] += 1;
    if (sugar > 250) diseases["Bacterial Infection"] += 2;

    // ===== FIND MAX DISEASE =====
    let maxDisease = "No Significant Disease Detected";
    let maxScore = 0;

    for (let disease in diseases) {
        if (diseases[disease] > maxScore) {
            maxScore = diseases[disease];
            maxDisease = disease;
        }
    }

    // ===== PERCENTAGE =====
    let totalScore = 12; 
    let percentage = ((maxScore / totalScore) * 100).toFixed(1);

    // ===== SEVERITY =====
    let severity = "Mild";

    if (percentage > 70) {
        severity = "Severe";
    } else if (percentage > 40) {
        severity = "Moderate";
    }

    // ===== ADVICE =====
    let advice = "";

    if (severity === "Severe") {
        advice = "Serious condition. Visit doctor immediately.";
    } 
    else if (severity === "Moderate") {
        advice = "Monitor symptoms and take basic medication.";
    } 
    else {
        advice = "Mild condition. Rest and stay hydrated.";
    }

    // ===== OUTPUT =====
    document.getElementById("result").innerHTML =
        "<b>Expected Disease:</b> " + maxDisease + "<br>" +
        "<b>Confidence:</b> " + percentage + "%<br>" +
        "<b>Advice:</b> " + advice;

    document.getElementById("severity").innerHTML =
        "Severity Level: <b>" + severity + "</b>";

    // ===== COLOR CODING (LAST) =====
    if (severity === "Severe") {
        document.getElementById("severity").style.color = "red";
    } 
    else if (severity === "Moderate") {
        document.getElementById("severity").style.color = "orange";
    } 
    else {
        document.getElementById("severity").style.color = "lightgreen";
    }
}