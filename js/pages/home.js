"use strict";
import { fetchProducts } from "../services/productService.js";
import { createProductCard } from "../components/productCard.js";

const container = document.getElementById("featured-products");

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
