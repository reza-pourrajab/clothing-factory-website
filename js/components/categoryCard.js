"use strict";
export function createCategoryCard(category) {
	return `
    <div class="categories-card py-2 px-2 p-sm-3 rounded-4 bg-white text-center">
      
       <div class="category-icon rounded-3 mx-auto d-flex align-items-center justify-content-center">
        <i class="bi ${category.icon} d-flex align-items-center justify-content-center"></i>
      </div>
      
      <h6 class="categories-card-title fw-bold heading-font-size mt-3 mb-sm-2">
        ${category.title}
      </h6>
      
      <span class="categories-card-description d-none d-sm-block text-font-size text-muted px-2">
        ${category.description}
      </span>

    </div>
  `;
}
