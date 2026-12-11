import axios from 'axios'

const api = axios.create({
    baseURL: "http://localhost:3000",
    //here server is having access to read and modify cookies/data from backend or 
    withCredentials: true
})

export async function register({ username, email, password }) {
    try {
        // const response = await post('http://localhost:3000/api/auth/register', {
        const response = await api.post("/api/auth/register", {

            username, email, password
        })
        // , {
        //     //here server is having access to read and modify cookies/data from backend or 
        //     // withCredentials: true
        // })

        return response.data
    }
    catch (err) {
             if (err.name !== 'TokenExpiredError') {
            console.error(err)
        }
        res.clearCookie('token')

    }
}

export async function login({ email, password }) {
    try {
        // const response = await axios.post('http://localhost:3000/api/auth/login', {
        const response = await api.post("/api/auth/login", {

            email, password
        })
        // ,
        //  {
        //     withCredentials: true,
        // }
        return response.data

    }
    catch (err) {
        console.log(err)
    }

}

export async function logout() {
    try {
        // const response = await axios.get('http://localhost:3000/api/auth/logout'
        const response = await api.get("/api/auth/logout")

        //     , {
        //     withCredentials: true
        // }


        return response.data
    } catch (err) {
        console.log(err)
    }
}

export async function getMe() {

    try {
        const response = await api.get("/api/auth/get-me")
        return response.data
    } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 401) {
            return null
        }
        throw err
    }
}
