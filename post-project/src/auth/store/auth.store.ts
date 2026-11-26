import {create} from 'zustand'
import { login, user } from '../actions/login.action'
import type { Author } from '../../interfaces/author.interface'
import { checkAuthAction } from '../actions/check-auth.action'

type AuthStatus = 'authenticated' | 'not-authenticated' | 'checking'

type AuthState = {

    // Properties
    token: string | null
    token_type: string | null
    user: Author | null
    authStatus: AuthStatus

    // Actions
    login: (username: string, password: string) => Promise<boolean>
    logout: () => void
    checkAuthStatus: () => Promise<boolean>
}

export const useAuthStore = create<AuthState>()((set) => ({

    token: null,
    token_type: null,
    user: null,
    authStatus: 'checking',

    login: async(username: string, password: string) => {
        
        try {
            const formSend = new URLSearchParams()
            formSend.append('username', username)
            formSend.append('password', password)
            const data = await login(formSend)
            localStorage.setItem('token', data.access_token)
            const userLogeded = await user()
            set({
                token: data.access_token,
                token_type: data.access_token,
                user: userLogeded,
                authStatus: 'authenticated'
            })
            return true
        } catch (error) {
            localStorage.removeItem('token')
            set({
                token: null,
                token_type: null,
                user: null,
                authStatus: 'not-authenticated'
            })
            return false
        }
    },

    logout: () => {
        localStorage.removeItem('token')
        set({token: null, token_type: null, user: null, authStatus: 'not-authenticated'})
    },

    checkAuthStatus: async () => {
        try {
            const {email, username, access_token, token_type} = await checkAuthAction()
            set({
                token: access_token,
                token_type,
                user: {
                    name_author: username,
                    email_author: email
                },
                authStatus: 'authenticated'
            })
            return true
        } catch (error) {
            set({
                token: null,
                token_type: null,
                user: null,
                authStatus: 'not-authenticated'
            })
            return false
        }
    }
}))