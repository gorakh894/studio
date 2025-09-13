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

export const forumPosts: ForumPost[] = [
  {
    id: "1",
    title: "How to deal with potato blight?",
    author: "Alice Green",
    avatar: "https://picsum.photos/seed/alice/40/40",
    date: "2 days ago",
    content: "I've started seeing some dark spots on the leaves of my potato plants. The weather has been really damp lately. I'm worried it's blight. What are the best organic treatments? I want to avoid harsh chemicals if possible. Any advice would be greatly appreciated!",
    tags: ["potatoes", "disease", "organic"],
    comments: [
      {
        author: "Bob Gardener",
        avatar: "https://picsum.photos/seed/bob/40/40",
        date: "2 days ago",
        content:
          "It does sound like blight. You should remove and destroy any affected leaves immediately to stop it from spreading. A copper-based fungicide is considered organic and can be effective if applied early.",
      },
      {
        author: "Charlie Farmer",
        avatar: "https://picsum.photos/seed/charlie/40/40",
        date: "1 day ago",
        content:
          "I agree with Bob. Also, make sure your plants have good air circulation. Next year, try to space them out more and choose a blight-resistant variety if you can find one for your region.",
      },
    ],
  },
  {
    id: "2",
    title: "Best cover crops for improving soil nitrogen?",
    author: "David Roots",
    avatar: "https://picsum.photos/seed/david/40/40",
    date: "5 days ago",
    content: "I'm planning my fall cover crops to prepare for next year's corn planting. I want to naturally boost the nitrogen levels in my soil. What are your go-to cover crops for this? I've heard about clover and vetch, but I'm not sure which is best.",
    tags: ["soil health", "cover crops", "nitrogen"],
    comments: [
      {
        author: "Fiona Fields",
        avatar: "https://picsum.photos/seed/fiona/40/40",
        date: "4 days ago",
        content:
          "Hairy vetch is a nitrogen-fixing powerhouse! It can add a lot of nitrogen to the soil. Just make sure you terminate it before it goes to seed. Crimson clover is another great option and is a bit easier to manage.",
      },
    ],
  },
  {
    id: "3",
    title: "Tips for first-time beekeeping",
    author: "Eve Honey",
    avatar: "https://picsum.photos/seed/eve/40/40",
    date: "1 week ago",
    content: "I'm getting my first hive this spring! I'm excited but also nervous. Does anyone have essential tips for a beginner? What's one thing you wish you knew when you started?",
    tags: ["beekeeping", "pollinators", "beginners"],
    comments: [
      {
        author: "Grace Hivehand",
        avatar: "https://picsum.photos/seed/grace/40/40",
        date: "6 days ago",
        content:
          "Congratulations! My biggest tip is to find a local mentor. Reading books is great, but having someone experienced to look over your shoulder is invaluable. Also, don't over-inspect your hive, especially in the beginning. Give them space to get established.",
      },
       {
        author: "Bob Gardener",
        avatar: "https://picsum.photos/seed/bob/40/40",
        date: "5 days ago",
        content:
          "Start with two hives, not one. If one hive struggles, you can share resources (like a frame of brood) from the stronger hive to help it along. It gives you more options.",
      },
    ],
  },
];
