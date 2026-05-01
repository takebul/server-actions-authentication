const posts = [
  {
    id: 1,
    title: "First Post",
    description: "ami ki korbo",
  },
  {
    id: 2,
    title: "Second Post",
    description: "Ja khushi tai korbo",
  },
  {
    id: 3,
    title: "Third Post",
    description: "Tui ja ami amar moto kore thaki",
  },
];

export const addPost = (newPost) => {
  posts.push(newPost);
  console.log(posts);
};

export const getPost = () => {
  return posts;
};
