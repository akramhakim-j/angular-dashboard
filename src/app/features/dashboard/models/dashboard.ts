export interface DashboardApiResponse {
  chartDonut: Array<any>;
  chartBar: Array<any>;
  tableUsers: DashboardUser[];
}

export interface DashboardUser {
  name?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  email?: string;
}
