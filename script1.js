document.getElementById('resumeForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // 1. Gather all form data into a single object
    const resumeData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        links: document.getElementById('links').value,
        ProfessionalSummary: document.getElementById('ProfessionalSummary').value,
        skills: document.getElementById('skills').value,
        education: document.getElementById('education').value,
        certifications: document.getElementById('certifications').value,
         
        references: document.getElementById('references').value
    };

    // 2. Save the data to localStorage
    // Convert the JavaScript object to a JSON string before saving
    localStorage.setItem("resumeData", JSON.stringify(resumeData));

    // 3. Redirect the user to the display page
    window.location.href = "resumedisplay.html";
    
    // NOTE: The previous code for generating the HTML preview 
    // and displaying it in the 'resumeOutput' div has been removed,
    // as the preview will now load on the 'resumedisplay.html' page.
});