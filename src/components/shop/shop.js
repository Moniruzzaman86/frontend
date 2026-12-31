import { IMAGE_URL } from "../../assets/api/Api";

export const photo = (name) => `${IMAGE_URL}${name}`;

// 114990 -> ৳1,14,990 (Bangladeshi digit grouping)
export const taka = (amount) => `৳${Number(amount || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

// Taken from the two prices, so the label can never disagree with them
export const saving = (product) => Math.max(0, Number(product?.product_price || 0) - Number(product?.final_price || 0));

export const byNewest = (a, b) => new Date(b.created_at) - new Date(a.created_at);
export const byPopular = (a, b) => (b.view || 0) - (a.view || 0);
export const byDiscount = (a, b) => saving(b) / b.product_price - saving(a) / a.product_price;

const KEY = "recently-viewed";
export const readRecent = () => {
    try {
        return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
        return [];
    }
};
export const saveRecent = ({ id, product_name, product_slug, product_image, final_price, product_price }) => {
    const rest = readRecent().filter((item) => item.id !== id);
    localStorage.setItem(KEY, JSON.stringify([{ id, product_name, product_slug, product_image, final_price, product_price }, ...rest].slice(0, 5)));
};
