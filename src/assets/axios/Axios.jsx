import axios from "axios";
import { API_URL } from './../api/Api';

// The free API sleeps when nobody visits and needs about a minute to wake up.
// Public shop data is saved in /demo/api.json: if the API has not answered
// within 3 seconds, or cannot be reached, the saved copy is shown instead.
const callApi = axios.getAdapter(axios.defaults.adapter);
let savedCopy;

// Search and filters on the saved copy, with the same rules as the API's filter-products
const filterSaved = (products = [], path) => {
    const query = new URLSearchParams(path.split('?')[1]);
    const within = (name, id) => !query.get(name) || query.get(name).split(',').includes(String(id));
    const search = (query.get('search') || '').toLowerCase();
    const min = Number(query.get('min_price'));
    const max = Number(query.get('max_price'));
    const found = products.filter((p) =>
        p.product_name.toLowerCase().includes(search) &&
        within('cat_ids', p.category_id) && within('subcat_ids', p.sub_category_id) &&
        within('brand_ids', p.brand_id) && within('warranty_ids', p.warranty_id) &&
        (!(min && max) || (p.final_price >= min && p.final_price <= max)) &&
        (!query.get('in_stock') || p.stock > 0));
    const order = {
        price_low_to_high: (a, b) => a.final_price - b.final_price,
        price_high_to_low: (a, b) => b.final_price - a.final_price,
    }[query.get('sort')] || ((a, b) => new Date(b.created_at) - new Date(a.created_at));
    const page = Number(query.get('page')) || 1;
    return { data: found.sort(order).slice((page - 1) * 24, page * 24), total: found.length, current_page: page, last_page: Math.max(1, Math.ceil(found.length / 24)) };
};

const fromSavedCopy = async (config) => {
    if ((config.method || 'get') !== 'get' || config.headers?.Authorization || !API_URL) return null;
    const url = config.url.startsWith('http') ? config.url : API_URL + config.url.replace(/^\//, '');
    if (!url.startsWith(API_URL)) return null;
    savedCopy ??= fetch('/demo/api.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
    const path = url.slice(API_URL.length);
    const copy = await savedCopy;
    const data = copy[path] ?? (path.startsWith('filter-products?') ? filterSaved(copy.products, path) : undefined);
    return data === undefined ? null : { data, status: 200, statusText: 'OK', headers: {}, config };
};

const demoAdapter = async (config) => {
    const live = callApi(config).then((response) => ({ response }), (error) => ({ error }));
    const first = await Promise.race([live, new Promise((resolve) => setTimeout(resolve, 3000, null))]);
    if (first?.response) return first.response;
    if (first?.error?.response) throw first.error; // the API answered, so show its real error
    const saved = await fromSavedCopy(config);
    if (saved) return saved;
    const result = await live;
    if (result.error) throw result.error;
    return result.response;
};
axios.defaults.adapter = demoAdapter;

const axo = axios.create({
    baseURL: API_URL,
    timeout: 70000, // free hosting can take about a minute to wake up
});

axo.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // The sample database resets when the free API restarts, which ends every sign-in
        if (error.response?.status === 401 && error.config?.headers?.Authorization) window.dispatchEvent(new Event('signed-out'));
        if (error.response) {
            console.error("Response error:", error.response.data);
        } else if (error.request) {
            console.error("No response received:", error.request);
        } else {
            console.error("Request error:", error.message);
        }
        return Promise.reject(error);
    }
);

export default axo;
