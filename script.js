// JavaScript functionality goes here
document.addEventListener("DOMContentLoaded", function() {
    // Image slider logic (you can use a library like Swiper.js for more advanced sliders)
    let currentSlide = 0;
    const slides = document.querySelectorAll(".slide");

    function showSlide(index) {
        slides[currentSlide].classList.remove("active");
        slides[index].classList.add("active");
        currentSlide = index;
    }

    // Automatically switch slides (you can adjust the timing)
    setInterval(function() {
        const nextSlide = (currentSlide + 1) % slides.length;
        showSlide(nextSlide);
    }, 5000); // Change slide every 5 seconds

    // Contact form submission
    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Fetch the form data
        const formData = new FormData(contactForm);
        const name = formData.get("name");
        const email = formData.get("email");
        const message = formData.get("message");

        // You can handle the form data submission here (e.g., send it to a server)
        console.log("Name: " + name);
        console.log("Email: " + email);
        console.log("Message: " + message);

        // Optionally, display a success message or reset the form
        contactForm.reset();
    });
});
