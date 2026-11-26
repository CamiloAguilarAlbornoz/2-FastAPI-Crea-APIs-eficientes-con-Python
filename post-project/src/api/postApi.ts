import axios from "axios";

const postApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
})

// Interceptor para que cualquer peticion verifique si existe el token y lo concatena
postApi.interceptors.request.use((config) => {

    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export {postApi}
