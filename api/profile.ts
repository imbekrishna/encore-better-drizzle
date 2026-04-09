import { APIError, api } from "encore.dev/api";
import { getAuthData } from "~encore/auth";

interface ProfileResponse {
    userID: string
}

export const getProfile = api(
    { auth: true, expose: true, method: 'GET', path: '/profile' },
    async (): Promise<ProfileResponse> => {
        const data = getAuthData();
        if (!data) {
            throw APIError.unauthenticated("invalid session");
        }

        return { userID: data.userID }
    }
)
