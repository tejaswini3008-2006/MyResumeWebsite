document.addEventListener("DOMContentLoaded", function () {

    // Automatically display current year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
