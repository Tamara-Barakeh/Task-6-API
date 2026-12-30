async function getPosts() {
  let posts = await fetch("https://dummyjson.com/posts");
  posts = await posts.json();
  return posts.posts;
}
async function getusers() {
  let users = await fetch("https://dummyjson.com/users?limit=208");
  users = await users.json();
  return users.users;
}

async function getPost(id) {
  let post = await fetch(`https://dummyjson.com/posts/${id}`);
  post = await post.json();
  return post;
}

async function getUser(id) {
  let user = await fetch(`https://dummyjson.com/users/${id}`);
  user = await user.json();
  return user;
}
