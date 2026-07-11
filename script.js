const categoryButtons = document.querySelectorAll(".category-tab");
const productCards = document.querySelectorAll(".product-card");
const heroLinks = document.querySelectorAll(".hero-link");

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    categoryButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    productCards.forEach((card) => {
      const shouldShow =
        selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

heroLinks.forEach((link) => {
  link.addEventListener("click", () => {
    heroLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
  });
});
