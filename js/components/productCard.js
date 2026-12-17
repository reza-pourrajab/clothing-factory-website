"use strict";

import { toPersianDigits } from "../utils/numbers.js";

export function createProductCard(product) {
	const cardText = product.usage || product.description || "";

	return `
    <div class="product-card bg-white rounded-4 overflow-hidden w-100 mx-auto">

      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" class="img-fluid object-fit-cover">
      </div>

      <div class="product-content d-flex flex-column gap-2 pt-3 px-2">
      <h5 class="product-title fw-bold heading-font-size m-0">${product.name}</h5>

      <p class="product-desc text-font-size m-0">
        ${toPersianDigits(cardText)}
      </p></div>

      <button class="product-btn btn-sm ms-auto d-flex align-items-center justify-content-center gap-1 rounded-3 px-2 py-1 me-1 me-md-3  mb-2 border-0 text-primary text-font-size" data-product-id="${product.id}">
       <span class="product-btn-text">مشاهده جزئیات</span>
        <i class="bi bi-arrow-left-short d-flex align-items-center justify-content-center"></i>
      </button>

    </div>
  `;
}
