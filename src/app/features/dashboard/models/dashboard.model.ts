export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  adminCount: number;
  viewerCount: number;
}

export interface GrowthDataPoint {
  month: string;
  count: number;
}
