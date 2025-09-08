import axios from "axios";

// Localhost
export const apiUrl = "http://127.0.0.1:8000/api/";
export const fileUrl = "http://localhost:8000/";
export const token = () => {
    const storedUserInfo = localStorage.getItem('userInfo');
    const data = JSON.parse(storedUserInfo);
    return data.token
}
export const axiosInstance = axios.create({
    baseURL: apiUrl,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

axiosInstance.interceptors.request.use(config => {
  config.headers.Authorization = `Bearer ${token()}`;
  console.log(config.headers.Authorization);
  return config;
});

// Global
// export const apiUrl = "https://backend.chalarsathitravels.com/api/";
// export const fileUrl = "https://backend.chalarsathitravels.com/";
// export const token = () => {
//     const storedUserInfo = localStorage.getItem('userInfo');
//     const data = JSON.parse(storedUserInfo);
//     return data.token
// }

