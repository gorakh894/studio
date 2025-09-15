export type Comment = {
  author: string;
  avatar: string;
  date: string;
  content: string;
};

export type ForumPost = {
  id: string;
  title: string;
  author: string;
  avatar: string;
  date: string;
  content: string;
  tags: string[];
  comments: Comment[];
};
