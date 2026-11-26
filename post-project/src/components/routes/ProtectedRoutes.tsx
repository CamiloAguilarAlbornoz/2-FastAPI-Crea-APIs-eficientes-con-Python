import type { PropsWithChildren } from "react"
import { useAuthStore } from "../../auth/store/auth.store"
import { Navigate } from "react-router"

/*
No puede entrar a las rutas a menos que esté autenticado
si no lo está se redirije a la ruta de login
*/
export const AuthenticatedRoutes = ({children}: PropsWithChildren) => {
    const {authStatus} = useAuthStore()
    if (authStatus === 'checking') return null
    if (authStatus === 'not-authenticated') return <Navigate to='/autn/login' />
    return children
}

/*
No puede entrar a las rutas a menos que NO esté autenticado
si no lo está se redirije a la ruta principal
*/
export const NotAuthenticatedRoutes = ({children}: PropsWithChildren) => {
    const {authStatus} = useAuthStore()
    if (authStatus === 'checking') return null
    if (authStatus === 'authenticated') return <Navigate to='/' />
    return children
}