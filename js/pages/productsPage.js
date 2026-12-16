"use strict";

import { fetchProducts } from "../services/productService.js";
import { createProductCard } from "../components/productCard.js";
import { setupProductModal } from "../components/productModal.js";

const allContainer = document.getElementById("allProductsContainer");
const fiberContainer = document.getElementById("fiberProductsContainer");
const fabricContainer = document.getElementById("fabricProductsContainer");
const woolContainer = document.getElementById("woolProductsContainer");
let allProducts = [];

function renderProducts(container, products) {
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

async function loadProducts() {
	try {
		const products = await fetchProducts();

		renderProducts(allContainer, products);

		const fiber = products.filter((p) => p.category === "fiber");
		renderProducts(fiberContainer, fiber);

		const fabric = products.filter((p) => p.category === "fabric");
		renderProducts(fabricContainer, fabric);

		const wool = products.filter((p) => p.category === "wool");
		renderProducts(woolContainer, wool);

		// ✅ این خط را اضافه کن
		setupProductModal(products);
	} catch (error) {
		console.error(error);
	}
}

loadProducts();
