export function setupProductModal(products) {
	document.addEventListener("click", (e) => {
		const btn = e.target.closest(".product-btn");
		if (!btn) return;

		const id = btn.dataset.productId;
		const product = products.find((p) => p.id == id);
		if (!product) return;

		document.getElementById("modalTitle").textContent = product.name;
		document.getElementById("modalImage").src = product.image;
		document.getElementById("modalDescription").textContent =
			product.description;

		const modal = new bootstrap.Modal(document.getElementById("productModal"));
		modal.show();
	});
}
