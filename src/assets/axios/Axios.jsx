import axios from "axios";
import { API_URL } from './../api/Api';

const axo = axios.create({
    baseURL: API_URL,
    timeout: 5000,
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
