const form = document.querySelector("form");
const messageBox = document.getElementById("form-message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = form.querySelectorAll("input, select, textarea");

    let allFilled = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") {
            allFilled = false;
        }
    });

    // 📞 Phone validation
    const phone = document.getElementById("phone").value.trim();

    if (!allFilled) {
        messageBox.style.color = "red";
        messageBox.textContent = "⚠ Please fill all fields before submitting.";
        return;
    }

    // check phone number length
    if (phone.length > 10 || phone.length < 10) {
        messageBox.style.color = "red";
        messageBox.textContent = "⚠ Phone number must be exactly 10 digits.";
        return;
    }

    messageBox.style.color = "green";
    messageBox.textContent = "Application submitted! We will contact you within 2 working days.";

    form.reset();
});
const elements = document.querySelectorAll(".form-container, .making-big, .hand-written");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

elements.forEach(el => observer.observe(el));