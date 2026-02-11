export const courses = [
  {
    id: 1,
    title: "Advanced React Patterns & Performance",
    instructor: "Sarah Drasner",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop",
    youtubeId: "w7ejDZ8SWv8", // React Conf Keynote
    duration: "4h 30m",
    level: "Advanced",
    progress: 45,
    description: "Master advanced React concepts including HOCs, Render Props, Custom Hooks, and performance optimization techniques.",
    modules: [
      {
        id: "m1",
        title: "Advanced Hooks",
        lessons: [
          { id: "l1", title: "useLayoutEffect vs useEffect", duration: "10:20", completed: true },
          { id: "l2", title: "Custom Hooks for Data Fetching", duration: "15:45", completed: true },
        ]
      },
      {
        id: "m2",
        title: "Performance",
        lessons: [
          { id: "l3", title: "React.memo and useMemo", duration: "12:30", completed: false },
          { id: "l4", title: "Code Splitting with React.lazy", duration: "08:15", completed: false },
        ]
      }
    ]
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    instructor: "Gary Simon",
    thumbnail: "https://images.unsplash.com/photo-1586717791821-3f44a5638d28?q=80&w=1000&auto=format&fit=crop",
    youtubeId: "c9Wg6Cb_YlU", // UX Design Course
    duration: "6h 15m",
    level: "Beginner",
    progress: 10,
    description: "Learn the fundamentals of UI/UX design, color theory, typography, and how to create stunning interfaces.",
    modules: [
      {
        id: "m1",
        title: "Design Fundamentals",
        lessons: [
          { id: "l1", title: "Color Theory Basics", duration: "14:20", completed: true },
          { id: "l2", title: "Typography Hierarchies", duration: "18:10", completed: false },
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Fullstack Next.js 14",
    instructor: "Lee Robinson",
    thumbnail: "https://images.unsplash.com/photo-1618477247222-ac59124c6e4a?q=80&w=1000&auto=format&fit=crop",
    youtubeId: "__mSgDEOyv8", // Next.js Conf
    duration: "8h 45m",
    level: "Intermediate",
    progress: 0,
    description: "Build production-ready fullstack applications with Next.js 14, Server Actions, and Prisma.",
    modules: [
      {
        id: "m1",
        title: "Introduction to Next.js",
        lessons: [
          { id: "l1", title: "App Router vs Pages Router", duration: "09:30", completed: false },
          { id: "l2", title: "Server Components", duration: "11:45", completed: false },
        ]
      }
    ]
  }
];
