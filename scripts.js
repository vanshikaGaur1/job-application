const form = document.getElementById("jobForm");
const resumeInput = document.getElementById("resume");
const preview = document.getElementById("preview");


resumeInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) {
        preview.style.display = "none";
        return;
    }

   
    const allowed = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowed.includes(file.type)) {
        alert("Only PDF, DOC, and DOCX files are allowed.");
        this.value = "";
        preview.style.display = "none";
        return;
    }


    if (file.size > 7 * 1024 * 1024) {
        alert("File size must be less than 7 MB.");
        this.value = "";
        preview.style.display = "none";
        return;
    }

    preview.innerHTML = 
        "File Selected:<br>" +
        "Name: " + file.name + "<br>" +
        "Size: " + (file.size / 1024 / 1024).toFixed(2) + " MB";

    preview.style.display = "block";
});


form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const salary = document.getElementById("salary").value;

  
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

  
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert("Phone number must be exactly 10 digits.");
        return;
    }

   
    if (salary < 100000 || salary > 5000000) {
        alert("Salary must be between ₹1,00,000 and ₹50,00,000.");
        return;
    }

 
    if (resumeInput.files.length === 0) {
        alert("Please upload your resume.");
        return;
    }

    alert("Application Submitted Successfully!");
});
