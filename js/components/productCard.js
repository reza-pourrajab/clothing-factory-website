"use strict";
export function createProductCard(product) {
	return `
    <div class="col-md-4 mb-4">
      <div class="card h-100 shadow-sm">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body text-center">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">${product.price} تومان</p>
        </div>
      </div>
    </div>
  `;
}
