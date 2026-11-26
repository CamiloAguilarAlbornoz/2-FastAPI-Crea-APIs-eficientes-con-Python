import { postApi } from "../../api/postApi";
import type { CheckAuthnResponse } from "../../interfaces/check-auth.response.interface";

export const checkAuthAction = async (): Promise<CheckAuthnResponse> => {

    const token = localStorage.getItem('token');
    if (!token) throw new Error('No token found');

    try {
        const { data } = await postApi.get<CheckAuthnResponse>('/api/v1/auth/check_authn')
        localStorage.setItem('token', data.access_token)
        return data
    } catch(error) {
        localStorage.removeItem('token')
        throw new Error('Token expired or no valid', { cause: error })
    }
}