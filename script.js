/* =========================================
   AUTISMCARE - MAIN JAVASCRIPT
========================================= */

// Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("open");
        const icon = menuToggle.querySelector("i");
        if (navbar.classList.contains("open")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("open");
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    });
}

// Header Scroll Effect
const header = document.getElementById("header");
function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 30) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}
window.addEventListener("scroll", handleHeaderScroll);
handleHeaderScroll();

// Active Navigation
const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {
    const scrollPosition = window.scrollY + 150;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navigationLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${sectionId}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}
window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();

// Voice Functionality
function speakText(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    }
}

// APPOINTMENT FORM SUBMISSION
function setupAppointmentForm() {
    const bookingForm = document.getElementById("booking-form") || document.getElementById("appointmentForm");
    const bookingMsg = document.getElementById("booking-message");

    if (bookingForm) {
        bookingForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const nameEl = document.getElementById("app-name") || document.getElementById("parentName");
            const emailEl = document.getElementById("app-email") || document.getElementById("email");
            const phoneEl = document.getElementById("app-phone") || document.getElementById("phone");
            const specialistEl = document.getElementById("app-specialist") || document.getElementById("specialistType");
            const dateEl = document.getElementById("app-date") || document.getElementById("preferredDate");

            const formData = {
                name: nameEl ? nameEl.value : "",
                email: emailEl ? emailEl.value : "",
                phone: phoneEl ? phoneEl.value : "",
                specialist: specialistEl ? specialistEl.value : "",
                date: dateEl ? dateEl.value : ""
            };

            try {
                const response = await fetch("http://localhost:5000/api/appointments", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    if (bookingMsg) {
                        bookingMsg.style.color = "#28a745";
                        bookingMsg.textContent = "✓ Appointment booked successfully!";
                        bookingMsg.style.display = "block";
                    }
                    alert("Aap ki appointment successfully submit ho gayi hai!");
                    bookingForm.reset();
                } else {
                    alert("Error: " + (data.error || "Form submit nahi ho saka"));
                }
            } catch (error) {
                console.error("Booking Error:", error);
                alert("Server Error! Make sure MongoDB connected successfully in terminal.");
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    setupAppointmentForm();
});