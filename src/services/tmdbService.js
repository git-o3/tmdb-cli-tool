import axios from "axios";
import dotenv from "dotenv";


dotenv.config();

const BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.TMDB_API_KEY;

const ENDPOINTS = {
    playing: "now_playing",
    popular: "popular",
    top: "top_rated",
    upcoming: "upcoming"
};

export const fetchMovies = async (type) => {
    const endpoint = ENDPOINTS[type];
    if (!endpoint) throw new Error("Invaild type specified");

    try {
        const response = await axios.get(`${BASE_URL}/${endpoint}`, {
            params: { api_key: API_KEY, language: "en-US", page: 1}
        })
        return response.data.results;
    } catch (error) {
        throw new Error(`TMBD API Error: ${error.response?.data?.status_message ||error.message }`);
    }
}