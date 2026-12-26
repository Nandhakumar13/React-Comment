
export const comments = [
  {
    id: "c1",
    parentId: null,
    user: {
      id: "u1",
      name: "John"
    },
    text: "This is a great post!",
    likesCount: 10,
    createdAt: "2026-12-26T10:00:00Z"
  },
  {
    id: "c2",
    parentId: "c1",
    user: {
      id: "u2",
      name: "Mike"
    },
    text: "Absolutely agree!",
    likesCount: 5,
    createdAt: "2026-12-26T10:05:00Z"
  },
  {
    id: "c3",
    parentId: "c1",
    user: {
      id: "u3",
      name: "Sarah"
    },
    text: "Thanks for sharing!",
    likesCount: 3,
    createdAt: "2026-12-26T10:10:00Z"
  },
  {
    id: "c4",
    parentId: "c2",
    user: {
      id: "u4",
      name: "David"
    },
    text: "I agree with Mike.",
    likesCount: 2,
    createdAt: "2026-12-26T10:15:00Z"
  },
  {
    id: "c5",
    parentId: null,
    user: {
      id: "u5",
      name: "Alex"
    },
    text: "Interesting discussion!",
    likesCount: 7,
    createdAt: "2026-12-26T10:20:00Z"
  }
];
