// Cart Functionality
let cartCount = 0;
const cartCountElement = document.getElementById("cart-count");

const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(button => {
    button.addEventListener("click", () => {
        cartCount++;
        cartCountElement.textContent = cartCount;

        alert("Product added to cart!");
    });
});

// Search Functionality
const searchInput = document.querySelector(".search-box input");
const searchButton = document.querySelector(".search-box button");
const products = document.querySelectorAll(".product-card");

function searchProducts() {
    const searchText = searchInput.value.toLowerCase();

    products.forEach(product => {
        const productName = product.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchText)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

searchButton.addEventListener("click", searchProducts);

searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        searchProducts();
    }
});

// Shop Now Button
const shopNowBtn = document.querySelector(".hero-content button");
const productsSection = document.querySelector(".products");

shopNowBtn.addEventListener("click", () => {
    productsSection.scrollIntoView({
        behavior: "smooth"
    });
});