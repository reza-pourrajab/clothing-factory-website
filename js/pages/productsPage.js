"use strict";

import {
	fetchProducts,
	getFilteredProducts,
	PRODUCT_CATEGORIES,
} from "../services/productService.js";
import { createProductCard } from "../components/productCard.js";
import { setupProductModal } from "../components/productModal.js";
import { renderSkeletonGrid } from "../components/skeletonCard.js";

const containers = {
	all: document.getElementById("allProductsContainer"),
	[PRODUCT_CATEGORIES.LAICO]: document.getElementById("laicoProductsContainer"),
	[PRODUCT_CATEGORIES.INDUSTRIAL_SEWING]: document.getElementById(
		"industrialSewingProductsContainer",
	),
	[PRODUCT_CATEGORIES.WINTER_WEAR]: document.getElementById(
		"winterWearProductsContainer",
	),
};

const searchInput = document.getElementById("searchInput");
const tabButtons = document.querySelectorAll(
	"#productsTabs [data-bs-toggle='tab']",
);

let allProducts = [];
let activeCategory = "all";
let modalReady = false;

const MIN_SEARCH_CHARS = 2;
const SEARCH_DEBOUNCE_MS = 300;

function debounce(fn, delay) {
	let timerId;
	return (...args) => {
		clearTimeout(timerId);
		timerId = setTimeout(() => fn(...args), delay);
	};
}

function getActiveQuery() {
	const raw = searchInput ? searchInput.value.trim() : "";
	return raw.length >= MIN_SEARCH_CHARS ? raw : "";
}

function emptyStateMarkup() {
	return `
		<div class="products-empty-state col-12 d-flex flex-column align-items-center justify-content-center text-center py-5">
			<i class="bi bi-search products-empty-state__icon"></i>
			<p class="products-empty-state__text text-muted mb-0 mt-3">
				محصولی با این مشخصات پیدا نشد.
			</p>
		</div>
	`;
}

function renderProducts(container, products) {
	if (!container) return;

	container.classList.remove("products-grid--visible");

	if (!products.length) {
		container.innerHTML = emptyStateMarkup();
	} else {
		container.innerHTML = products
			.map(
				(p) => `
			<div class="col-6 col-md-4 col-lg-3">
				${createProductCard(p)}
			</div>
		`,
			)
			.join("");
	}

	requestAnimationFrame(() => {
		container.classList.add("products-grid--visible");
	});
}

function renderAllTabs() {
	const query = getActiveQuery();

	renderProducts(
		containers.all,
		getFilteredProducts(allProducts, { category: "all", query }),
	);

	Object.values(PRODUCT_CATEGORIES).forEach((categoryKey) => {
		renderProducts(
			containers[categoryKey],
			getFilteredProducts(allProducts, { category: categoryKey, query }),
		);
	});
}

function showSkeletons() {
	Object.values(containers).forEach((container) => {
		renderSkeletonGrid(container, 8, true);
	});
}

function showLoadError() {
	Object.values(containers).forEach((container) => {
		if (!container) return;
		container.innerHTML = `
			<div class="col-12 text-center text-danger py-5">
				خطا در دریافت محصولات. لطفاً دوباره تلاش کنید.
			</div>
		`;
	});
}

function setupSearch() {
	if (!searchInput) return;
	searchInput.addEventListener(
		"input",
		debounce(renderAllTabs, SEARCH_DEBOUNCE_MS),
	);
}

function setupTabTracking() {
	tabButtons.forEach((btn) => {
		btn.addEventListener("shown.bs.tab", () => {
			activeCategory = btn.id.replace("tab-", "");
		});
	});
}

async function loadProducts() {
	showSkeletons();

	try {
		allProducts = await fetchProducts();
		renderAllTabs();

		if (!modalReady) {
			setupProductModal(allProducts);
			modalReady = true;
		}
	} catch (error) {
		console.error(error);
		showLoadError();
	}
}

setupSearch();
setupTabTracking();
loadProducts();
