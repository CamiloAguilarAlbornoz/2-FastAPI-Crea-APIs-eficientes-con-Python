import { postApi } from "../../api/postApi";
import type { AuthResponse } from "../../interfaces/auth.response.interface";
import type { Author } from "../../interfaces/author.interface";
import type { UserResponse } from "../../interfaces/user.response.interface";

export const login = async (formData: URLSearchParams): Promise<AuthResponse> => {
    
    try {
        const {data} = await postApi.post<AuthResponse>('/api/v1/auth/login', formData,
        {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        })
        return data
    } catch (error) {
        throw error
    }
}

export const user = async (): Promise<Author> => {

    try {
        const {data} = await postApi.get<UserResponse>('/api/v1/auth/me')
        return {
            'email_author': data.email,
            'name_author': data.username
        }
    } catch (error) {
        throw error
    }
}