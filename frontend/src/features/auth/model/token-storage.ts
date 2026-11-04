const ACCESS_TOKEN_KEY = "accessToken";

export function getAccessToken() {
    return sessionStorage.getItem(ACCESS_TOKEN_KEY) ?? "";
}

export function setAccessToken(newToken: string) {
    sessionStorage.setItem(ACCESS_TOKEN_KEY, newToken);
}

export function cleanAccessToken() {
    sessionStorage.removeItem(ACCESS_TOKEN_KEY);
}
