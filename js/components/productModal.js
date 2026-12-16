"use strict";

import { getModalFieldsForCategory } from "../services/productService.js";

let currentProducts = [];
let listenerAttached = false;

function renderFields(product) {
	const fieldsContainer = document.getElementById("productDetailFields");
	const fields = getModalFieldsForCategory(product.category);

	const rows = fields
		.filter((field) => product[field.key]) // فیلدهایی که مقدار ندارند نمایش داده نمی‌شوند
		.map(
			(field) => `
				<li class="product-detail-sheet__field d-flex align-items-center gap-2">
					<span class="product-detail-sheet__field-label fw-semibold text-font-size">${field.label} :</span>
					<span class="product-detail-sheet__field-value text-font-size">${product[field.key]}</span>
				</li>
			`,
		)
		.join("");

	fieldsContainer.innerHTML =
		rows ||
		`<li class="text-muted text-font-size">مشخصاتی برای این محصول ثبت نشده است.</li>`;

	// توضیح محصول (در صورت وجود) زیر مشخصات نمایش داده می‌شود
	if (product.description) {
		fieldsContainer.innerHTML += `
			<li class="product-detail-sheet__description text-font-size pt-2 border-top mt-2">
				${product.description}
			</li>
		`;
	}
}

export function setupProductModal(products) {
	// فقط آخرین لیست محصولات را نگه می‌داریم؛ اگر این تابع دوباره صدا زده شود
	// (مثلاً بعد از رفرش دیتا)، به‌جای ثبت یک Listener جدید، همین یکی را به‌روز می‌کنیم
	currentProducts = products;

	if (listenerAttached) return;
	listenerAttached = true;

	document.addEventListener("click", (e) => {
		const btn = e.target.closest(".product-btn");
		if (!btn) return;

		const id = btn.dataset.productId;
		const product = currentProducts.find((p) => p.id == id);
		if (!product) return;

		document.getElementById("productDetailSheetLabel").textContent =
			product.name;
		document.getElementById("productDetailImage").src = product.image;
		document.getElementById("productDetailImage").alt = product.name;

		renderFields(product);

		const sheet = new bootstrap.Offcanvas(
			document.getElementById("productDetailSheet"),
		);
		sheet.show();
	});
}
