import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const { user, setuser, loading, setloading } = context

    const handleLogin = async ({ email, password }) => {
        setloading(true)
        try {
            const data = await login({ email, password })
            if (!data?.user) {
                return {
                    success: false,
                    message: "The login response did not include a user."
                }
            }
            setuser(data.user)
            return { success: true }
        }
        catch (err) {
            console.error("Login failed:", err)
            return {
                success: false,
                message: err.response?.data?.message || "Unable to sign in. Please try again."
            }
        }
        finally {
            setloading(false)
        }

    }
    const handleRegister = async ({ username, email, password }) => {
        setloading(true)

        try {
            const data = await register({ username, email, password })

            setuser(data.user)
        } catch (err) {
            console.log(err)
        }
        finally {
            setloading(false)
        }
    }

    const handleLogout = async () => {
        setloading(true)
        try {
            const data = await logout()
            setuser(null)
        }
        catch (err) {
            console.log(err)
        }
        finally {
            setloading(false)
        }
    }
    useEffect(() => {
        const getAndSetUser = async () => {
           
           try{
            const data = await getMe()
            setuser(data?.user ?? null)
           }catch(err){
            console.log(err)
           }finally{
            setloading(false)
        }}
        getAndSetUser()
    }, [])

    return { user, loading, handleRegister, handleLogin, handleLogout }

}

