const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    hamburger.classList.toggle("active");
});


const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();

        if(rect.top < window.innerHeight - 100){
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
});


const skillBars = document.querySelectorAll(".progress");

window.addEventListener("scroll", () => {
    skillBars.forEach(bar => {
        const barRect = bar.getBoundingClientRect();
        if(barRect.top < window.innerHeight - 100){
            bar.style.animationPlayState = "running";
        }
    });
});


const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Message sent successfully! I’ll get back to you soon.");
});
