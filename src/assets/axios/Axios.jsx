import axios from "axios";
import { API_URL } from './../api/Api';

// The free API sleeps when nobody visits and needs about a minute to wake up.
// Public shop data is saved in /demo/api.json: if the API has not answered
// within 3 seconds, or cannot be reached, the saved copy is shown instead.
const callApi = axios.getAdapter(axios.defaults.adapter);
let savedCopy;

const fromSavedCopy = async (config) => {
    if ((config.method || 'get') !== 'get' || config.headers?.Authorization || !API_URL) return null;
    const url = config.url.startsWith('http') ? config.url : API_URL + config.url.replace(/^\//, '');
    if (!url.startsWith(API_URL)) return null;
    savedCopy ??= fetch('/demo/api.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
    const data = (await savedCopy)[url.slice(API_URL.length)];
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
