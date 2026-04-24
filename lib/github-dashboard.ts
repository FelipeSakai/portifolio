export type GithubTone = 'violet' | 'blue' | 'slate' | 'green';

export type GithubActivityItem = {
  title: string;
  subtitle: string;
  tone: GithubTone;
};

export type GithubDashboardData = {
  publicRepos: number;
  commitsThisMonth: number;
  pushEventsThisMonth: number;
  activeRepos: number;
  recentActivity: GithubActivityItem[];
};
