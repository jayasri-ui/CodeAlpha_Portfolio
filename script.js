// Welcome message
console.log("Welcome to my Portfolio!");

// Navigation click message
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function() {
        console.log("You clicked: " + this.textContent);
    });
});