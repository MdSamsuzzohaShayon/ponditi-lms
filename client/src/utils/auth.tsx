import { IAuthTokenPayload, UserRoleEnum } from "@/types"
import { USER_ROLES } from "./constants"
import { decodeJwt, JWTPayload } from "jose"

const isUserRole = (value: unknown): value is UserRoleEnum =>
    typeof value === 'string' && USER_ROLES.includes(value as UserRoleEnum)



const isAuthTokenPayload = (payload: JWTPayload): payload is IAuthTokenPayload =>
    typeof payload.id === 'number' &&
    typeof payload.email === 'string' &&
    isUserRole(payload.role)

const isTokenExpired = ({ exp }: JWTPayload): boolean =>
    typeof exp === 'number' && exp * 1000 <= Date.now()


/* ------------------------ Token handling ------------------------- */

export const decodeAuthToken = (token: string | undefined): IAuthTokenPayload | null => {
    if (!token) return null

    try {
        const payload = decodeJwt(token);
        if (!payload) return null;
        if (isTokenExpired(payload)) return null;
        if (!isAuthTokenPayload(payload)) return null
        return payload
    } catch {
        // Malformed token
        return null
    }
}
