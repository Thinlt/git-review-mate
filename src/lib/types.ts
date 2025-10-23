export type MergeRequestStatus = 'pending' | 'approved' | 'rejected' | 'merged';
export type ProjectType = 'Javascript/Typescript' | 'PHP';

export type Author = {
  name: string;
  avatarUrl: string;
};

export type ReviewSuggestion = {
  category: 'Security' | 'Performance' | 'Style' | 'Bug';
  description: string;
  codeSnippet?: string;
};

export type Review = {
  isApproved: boolean;
  summary: string;
  suggestions: ReviewSuggestion[];
};

export type MergeRequest = {
  id: number;
  title: string;
  author: Author;
  status: MergeRequestStatus;
  projectType: ProjectType;
  sourceBranch: string;
  targetBranch: string;
  createdAt: string;
  diff: string;
  review?: Review;
};
