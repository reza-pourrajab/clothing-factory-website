"use strict";

/**
 * یک کارت اسکلتون (Placeholder) هم‌شکل کارت محصول واقعی،
 * برای نمایش در حین دریافت دیتا از سرور
 */
export function createSkeletonCard() {
	return `
		<div class="skeleton-card bg-white rounded-4 overflow-hidden w-100 mx-auto">
			<div class="skeleton-shimmer skeleton-card__image"></div>
			<div class="skeleton-card__body d-flex flex-column gap-2 pt-3 px-2 pb-2">
				<div class="skeleton-shimmer skeleton-card__line skeleton-card__line--title"></div>
				<div class="skeleton-shimmer skeleton-card__line"></div>
				<div class="skeleton-shimmer skeleton-card__line skeleton-card__line--short"></div>
			</div>
		</div>
	`;
}

/**
 * رندر چند کارت اسکلتون داخل یک کانتینر مشخص (برای جایگزینی موقت تا لود دیتا)
 * wrapInCol: true برای کانتینرهای Bootstrap (row/col مثل صفحه محصولات)،
 * false برای کانتینرهایی که خودشان CSS Grid دارند (مثل #featured-products در لندینگ)
 */
export function renderSkeletonGrid(container, count = 4, wrapInCol = true) {
	if (!container) return;
	container.innerHTML = Array.from({ length: count })
		.map((_, i) =>
			wrapInCol
				? `<div class="col-6 col-md-4 col-lg-3">${createSkeletonCard()}</div>`
				: createSkeletonCard(),
		)
		.join("");
}
