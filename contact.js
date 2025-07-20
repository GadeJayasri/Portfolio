document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("contact-form");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        // Fetch form values
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        // You can perform form validation here

        // For this example, we'll just log the values to the console
        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Message:", message);

        // You can send the form data to a server using AJAX or any other method here
    });
});
