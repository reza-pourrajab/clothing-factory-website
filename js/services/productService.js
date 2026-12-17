"use strict";

const DATA_URL = "./data/products.json";

// شناسه دسته‌بندی‌های نهایی محصولات
export const PRODUCT_CATEGORIES = {
	LAICO: "laico", // لایکو (پشم شیشه)
	INDUSTRIAL_SEWING: "industrial-sewing", // دوخت صنعتی پارچه
	WINTER_WEAR: "winter-wear", // پوشاک زمستانه
};

// نگاشت هر دسته‌بندی به فیلدهایی که باید در مودال نمایش داده شوند
// (ترتیب آرایه، ترتیب نمایش در مودال را هم مشخص می‌کند)
export const CATEGORY_MODAL_FIELDS = {
	[PRODUCT_CATEGORIES.LAICO]: [
		{ key: "weight", label: "گرماژ" },
		{ key: "thickness", label: "ضخامت" },
		{ key: "width", label: "عرض" },
		{ key: "usage", label: "موارد مصرف" },
	],
	[PRODUCT_CATEGORIES.INDUSTRIAL_SEWING]: [
		{ key: "pattern", label: "طرح" },
		{ key: "weight", label: "گرماژ" },
		{ key: "width", label: "عرض" },
		{ key: "usage", label: "موارد مصرف" },
	],
	[PRODUCT_CATEGORIES.WINTER_WEAR]: [
		{ key: "sizes", label: "سایزبندی" },
		{ key: "colors", label: "رنگ‌بندی" },
		{ key: "material", label: "جنس" },
	],
};

let cachedProducts = null;

/**
 * دریافت تمام محصولات از فایل JSON (با کش ساده در حافظه برای جلوگیری از fetch تکراری)
 */
export async function fetchProducts({ forceRefresh = false } = {}) {
	if (cachedProducts && !forceRefresh) {
		return cachedProducts;
	}

	let response;
	try {
		response = await fetch(DATA_URL);
	} catch (networkError) {
		throw new Error("ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید.");
	}

	if (!response.ok) {
		throw new Error("خطا در دریافت اطلاعات محصولات");
	}

	let data;
	try {
		data = await response.json();
	} catch (parseError) {
		throw new Error("اطلاعات محصولات نامعتبر است");
	}

	if (!Array.isArray(data)) {
		throw new Error("ساختار اطلاعات محصولات نامعتبر است");
	}

	cachedProducts = data;
	return cachedProducts;
}

/**
 * فیلتر محصولات بر اساس دسته‌بندی
 * categoryKey یکی از مقادیر PRODUCT_CATEGORIES یا "all" است
 */
export function filterProductsByCategory(products, categoryKey) {
	if (!categoryKey || categoryKey === "all") {
		return products;
	}
	return products.filter((product) => product.category === categoryKey);
}

/**
 * جستجوی محصولات بر اساس نام (بدون حساسیت به بزرگی/کوچکی حروف و فاصله‌های اضافه)
 */
export function searchProductsByName(products, query) {
	const normalized = (query || "").trim().toLowerCase();
	if (!normalized) {
		return products;
	}
	return products.filter((product) =>
		(product.name || "").toLowerCase().includes(normalized),
	);
}

/**
 * ترکیب فیلتر دسته‌بندی + جستجو در یک تابع، برای استفاده مستقیم در صفحات
 */
export function getFilteredProducts(
	products,
	{ category = "all", query = "" } = {},
) {
	const byCategory = filterProductsByCategory(products, category);
	return searchProductsByName(byCategory, query);
}

/**
 * برگرداندن تعریف فیلدهای مودال مخصوص یک دسته‌بندی
 */
export function getModalFieldsForCategory(categoryKey) {
	return CATEGORY_MODAL_FIELDS[categoryKey] || [];
}
