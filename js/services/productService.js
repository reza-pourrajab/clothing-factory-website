"use strict";
const DATA_URL = "./data/products.json";
export async function fetchProducts() {
	const response = await fetch(DATA_URL);

	if (!response.ok) {
		throw new Error("خطا در دریافت محصولات");
	}

	return await response.json();
}
