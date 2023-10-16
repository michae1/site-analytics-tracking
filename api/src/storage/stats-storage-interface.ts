export interface IStatsStorage {
    init(): Promise<void>
    getUserStats(id: string): Promise<number>
    increment(id: string): Promise<void>
}
