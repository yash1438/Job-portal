document.addEventListener("DOMContentLoaded", () => {
    // Retrieve data from localStorage
    const data = JSON.parse(localStorage.getItem("resumeData"));

    if (!data) {
        // Handle case where data is missing (e.g., user navigated directly)
        document.getElementById("resumeContent").innerHTML = "<h2>No resume data found. Please go back and fill out the form.</h2>";
        document.getElementById("downloadButton").style.display = 'none';
        return;
    }

    // --- 1. Populate Contact and Summary Data ---
    document.getElementById("resName").innerText = data.name || "N/A";
    document.getElementById("resEmail").innerText = data.email || "N/A";
    document.getElementById("resPhone").innerText = data.phone || "N/A";
    document.getElementById("resAddress").innerText = data.address || "N/A";
    document.getElementById("resProfessionalSummary").innerText = data.ProfessionalSummary || "N/A";
    
    // Use innerText on <pre> to preserve line breaks from textarea
    document.getElementById("resEducation").innerText = data.education || "N/A"; 
    document.getElementById("resCertifications").innerText = data.certifications || "N/A"; 
    document.getElementById("resReferences").innerText = data.references || "Available upon request";

    // --- 2. Populate Skills (list) ---
    const skillsList = document.getElementById("resSkills");
    // Ensure data.skills exists and is a string before splitting
    if (data.skills) {
        data.skills.split(",").forEach(skill => {
            const trimmedSkill = skill.trim();
            if (trimmedSkill) { // Only add non-empty skills
                let li = document.createElement("li");
                li.innerText = trimmedSkill;
                skillsList.appendChild(li);
            }
        });
    }

    // --- 3. Populate Links (list of clickable links) ---
    const linksList = document.getElementById("resLinks");
    // Ensure data.links exists and is a string before splitting
    if (data.links) {
        // Split by line break to handle multiple links
        data.links.split('\n').forEach(link => {
            const trimmedLink = link.trim();
            if (trimmedLink) { // Only add non-empty links
                let li = document.createElement("li");
                let a = document.createElement("a");
                a.href = trimmedLink.startsWith('http') ? trimmedLink : `https://${trimmedLink}`; // Add https:// if missing
                a.innerText = trimmedLink;
                a.target = "_blank"; // Open in new tab
                li.appendChild(a);
                linksList.appendChild(li);
            }
        });
    }


    // --- 4. Download Functionality ---
    document.getElementById("downloadButton").addEventListener("click", downloadPDF);
});

function downloadPDF() {
    // This triggers the browser's print dialog, which allows saving as PDF
    window.print();
}