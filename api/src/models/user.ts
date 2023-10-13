export interface User {
    login: string,
    key: string,
    requestsAmount: number,
    account_id: number,
    expiredAt: number
}

export type UserStats = Record<string, number>
