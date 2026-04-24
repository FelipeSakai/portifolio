export type GithubTone = 'violet' | 'blue' | 'slate' | 'green';

export type GithubActivityItem = {
  title: string;
  subtitle: string;
  tone: GithubTone;
};

export type GithubActivityTrendItem = {
  label: string;
  commits: number;
};

export type GithubRepoActivityItem = {
  name: string;
  commits: number;
};

export type GithubDashboardData = {
  publicRepos: number;
  commitsThisMonth: number;
  pushEventsThisMonth: number;
  activeRepos: number;
  recentActivity: GithubActivityItem[];
  activityTrend: GithubActivityTrendItem[];
  repoActivity: GithubRepoActivityItem[];
};
