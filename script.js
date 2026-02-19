const buttons = document.querySelectorAll(".filter-buttons button");
const images = document.querySelectorAll(".image-card");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        document.querySelector(".active").classList.remove("active");
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        images.forEach(image => {
            if (filterValue === "all" || image.classList.contains(filterValue)) {
                image.classList.remove("hide");
            } else {
                image.classList.add("hide");
            }
        });

    });
});
