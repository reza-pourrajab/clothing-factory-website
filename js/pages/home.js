"use strict";
import { fetchProducts } from "../services/productService.js";
import { createProductCard } from "../components/productCard.js";
import { categories } from "../../data/categories.js";
import { createCategoryCard } from "../components/categoryCard.js";
import { toPersianDigits } from "../utils/numbers.js";
import { setupProductModal } from "../components/productModal.js";
import { renderSkeletonGrid } from "../components/skeletonCard.js";

const container = document.getElementById("featured-products"); // js/pages/home.js
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const offcanvasElement = document.getElementById("offcanvasNavbar");

window.addEventListener("scroll", () => {
	let current = "";
	sections.forEach((section) => {
		const sectionTop = section.offsetTop - 100; // offset برای هدر
		if (window.scrollY >= sectionTop) {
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

navLinks.forEach((link) => {
	link.addEventListener("click", () => {
		navLinks.forEach((item) => item.classList.remove("active"));
		link.classList.add("active");

		if (offcanvasElement && window.innerWidth < 768) {
			const offcanvasInstance =
				bootstrap.Offcanvas.getInstance(offcanvasElement);
			if (offcanvasInstance) {
				offcanvasInstance.hide();
			}
		}
	});
});
// categories
function loadCategories() {
	const wrapper = document.getElementById("categories-wrapper");

	wrapper.innerHTML = categories
		.map((category) => createCategoryCard(category))
		.join("");
}

async function loadFeaturedProducts() {
	// اسکلتون تا زمان دریافت دیتا (کانتینر خودش CSS Grid دارد، پس wrapInCol=false)
	renderSkeletonGrid(container, 4, false);

	try {
		const products = await fetchProducts();

		const featured = products.slice(0, 4);

		container.innerHTML = featured
			.map((product) => createProductCard(product))
			.join("");
		setupProductModal(products);
	} catch (error) {
		container.innerHTML =
			"<p class='text-danger text-center '>خطا در بارگذاری محصولات</p>";
	}
}
function convertFooterNumbers() {
	const targets = document.querySelectorAll(
		".footer-contact a, .footer-contact-address",
	);

	targets.forEach((el) => {
		el.textContent = toPersianDigits(el.textContent);
	});
}

loadFeaturedProducts();
loadCategories();
convertFooterNumbers();
