// Toggle menu + change icon
document.querySelector(".toggler").addEventListener("click", function () {
    const menu = document.querySelector(".menu-part");
    const icon = this.querySelector("i");
    menu.classList.toggle("d-block");

    // Switch icon
    if (icon.classList.contains("fa-bars")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

// Auto close when clicking a nav link
document.querySelectorAll(".menu-part a").forEach(link => {
    link.addEventListener("click", function () {
        document.querySelector(".menu-part").classList.remove("d-block");

        const icon = document.querySelector(".toggler i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});

console.log(3 - 2 + "1")

