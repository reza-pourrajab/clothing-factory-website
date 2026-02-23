"use strict";
export async function fetchProducts() {
	const response = await fetch("/data/products.json");

	if (!response.ok) {
		throw new Error("خطا در دریافت محصولات");
	}

	return await response.json();
}
