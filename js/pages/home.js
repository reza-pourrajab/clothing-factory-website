"use strict";
import { fetchProducts } from "../services/productService.js";
import { createProductCard } from "../components/productCard.js";

const container = document.getElementById("featured-products"); // js/pages/home.js
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

window.addEventListener("scroll", () => {
	let current = "";
	sections.forEach((section) => {
		const sectionTop = section.offsetTop - 70; // offset برای هدر
		if (pageYOffset >= sectionTop) {
			current = section.getAttribute("id");
		}
	});

	navLinks.forEach((link) => {
		link.classList.remove("active");
		if (link.getAttribute("href") === "#" + current) {
			link.classList.add("active");
		}
	});
});

async function loadFeaturedProducts() {
	try {
		const products = await fetchProducts();

		const featured = products.slice(0, 4);

		container.innerHTML = featured
			.map((product) => createProductCard(product))
			.join("");
	} catch (error) {
		container.innerHTML = "<p class='text-danger'>خطا در بارگذاری محصولات</p>";
	}
}

loadFeaturedProducts();
