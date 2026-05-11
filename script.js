const exploreBtn = document.querySelector(".primary-btn");
const plansBtn = document.querySelector(".secondary-btn");
const navBtn = document.querySelector(".nav-btn");

const mealButtons = document.querySelectorAll(
    ".special-item button, .meal-row button, .mini-row button, .food-bottom button"
);

const planButtons = document.querySelectorAll(".plan-btn");

/* UPDATE CART COUNT */
function updateCartCount() {
    const cartCount = document.querySelector("#cartCount");
    const selectedMeals = JSON.parse(localStorage.getItem("selectedMeals")) || [];

    if (cartCount) {
        cartCount.innerText = selectedMeals.length;
    }
}

updateCartCount();

if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        window.location.href = "menu.html";
    });
}

if (plansBtn) {
    plansBtn.addEventListener("click", () => {
        window.location.href = "plans.html";
    });
}

if (navBtn) {
    navBtn.addEventListener("click", () => {
        window.location.href = "order.html";
    });
}

/* ADD MULTIPLE MEALS TO CART */
mealButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const item = button.closest(".special-item, .meal-row, .mini-row, .food-card");

        let mealName = "Selected meal";

        if (item && item.querySelector("h3")) {
            mealName = item.querySelector("h3").innerText;
        }

        let selectedMeals = JSON.parse(localStorage.getItem("selectedMeals")) || [];

        if (!selectedMeals.includes(mealName)) {
            selectedMeals.push(mealName);
            localStorage.setItem("selectedMeals", JSON.stringify(selectedMeals));
            updateCartCount();
        }
    });
});

/* SEND SELECTED PLAN TO ORDER PAGE */
planButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const planCard = button.closest(".plan-card");

        let planName = "";

        if (planCard && planCard.querySelector("h3")) {
            planName = planCard.querySelector("h3").innerText;
        }

        const encodedPlan = encodeURIComponent(planName);
        window.location.href = `order.html?plan=${encodedPlan}`;
    });
});

const whyBtn = document.querySelector(".why-btn");

if (whyBtn) {
    whyBtn.addEventListener("click", () => {
        window.location.href = "order.html";
    });
}

/* MENU FILTER */
const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.category;

        foodCards.forEach((card) => {
            const cardCategories = card.dataset.category.split(" ");

            if (category === "all" || cardCategories.includes(category)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

/* AUTO FILL SELECTED MEALS + PLAN ON ORDER PAGE */
const selectedMealsBox = document.querySelector("#selectedMeals");
const planSelect = document.querySelector("#plan");

if (selectedMealsBox) {
    const selectedMeals = JSON.parse(localStorage.getItem("selectedMeals")) || [];

    if (selectedMeals.length > 0) {
        selectedMealsBox.value = selectedMeals.join("\n");
    }
}

if (planSelect) {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedPlan = urlParams.get("plan");

    if (selectedPlan) {
        planSelect.value = selectedPlan;
    }
}

/* ORDER FORM VALIDATION */
const orderForm = document.querySelector(".order-form");

if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const phone = document.querySelector("#phone").value.trim();
        const meal = document.querySelector("#meal").value;
        const plan = document.querySelector("#plan").value;
        const quantity = document.querySelector("#quantity").value;
        const mealTime = document.querySelector("#mealTime").value;
        const deliveryTime = document.querySelector("#deliveryTime").value;
        const address = document.querySelector("#address").value.trim();
        const selectedMeals = document.querySelector("#selectedMeals")?.value.trim();

        if (!name || !phone || !meal || !plan || !quantity || !mealTime || !deliveryTime || !address) {
            alert("Please fill all required fields.");
            return;
        }

        alert(
            `Thank you, ${name}! Your order request has been submitted.\n\nSelected Meals:\n${selectedMeals || "No meal selected"}\n\nPlan: ${plan}\nQuantity: ${quantity}\nMeal Time: ${mealTime}\nPreferred Delivery: ${deliveryTime}`
        );

        localStorage.removeItem("selectedMeals");
        orderForm.reset();
        updateCartCount();
    });
}