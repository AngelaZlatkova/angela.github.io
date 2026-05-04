const links = document.querySelectorAll(".meni-parts a");

links.forEach(link => {
    link.addEventListener("click", function() {
        // тргни active од сите
        links.forEach(l => l.classList.remove("active"));

        // додај active на кликнатиот
        this.classList.add("active");
    });
});

const recipes = document.querySelectorAll(".rectangle");
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popup-title");
const popupText = document.getElementById("popup-text");
const closeBtn = document.querySelector(".close-btn");

const recipeData = [
    {title: "Oatmeal", text: "Healthy oatmeal with fruits and honey."},
    {title: "Healthy toasts", text: "Whole grain toast with avocado."},
    {title: "Protein Pancakes", text: "High protein pancakes for energy."},
    {title: "Pasta salad", text: "Fresh pasta salad with veggies."},
    {title: "Broccoli fritters", text: "Crispy and healthy broccoli bites."},
    {title: "Beef bowl", text: "Protein-rich beef with rice and veggies."},
    {title: "Tiramisu", text: "Healthy cottage cheese tiramisu."},
    {title: "Banana bread", text: "Soft and natural sweet banana bread."},
    {title: "Brownie bites", text: "Chocolate bites with raspberries."}
];

recipes.forEach((recipe, index) => {
    recipe.addEventListener("click", () => {
        popup.style.display = "flex";
        popupTitle.textContent = recipeData[index].title;
        popupText.textContent = recipeData[index].text;
    });
});

closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === popup) {
        popup.style.display = "none";
    }
});