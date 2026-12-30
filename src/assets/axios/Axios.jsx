import axios from "axios";
import { API_URL } from './../api/Api';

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
