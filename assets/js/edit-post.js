const editPostForm = document.getElementById("editPostForm");
let search = window.location.search;
const params = new URLSearchParams(search);
console.log(params.get("id"));
const id = params.get("id");
const userId = document.querySelector("#userID");
const title = document.querySelector("#title");
const body = document.querySelector("#body");
fillSelect();

async function fillEditPostForm() {
  await fillSelect();
  let oldPost = await getPost(id);
  console.log(oldPost);
  title.value = oldPost.title;
  body.value = oldPost.body;
  userId.value = oldPost.userId;
}

fillEditPostForm();

editPostForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const updatedPost = {
    userId: userId.value,
    title: title.value,
    body: body.value,
  };
  fetch(`https://dummyjson.com/posts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(updatedPost),
  })
    .then((res) => res.json())
    .then((res) => {
      console.log(res);
      window.location.href = "/index.html";
    })
    .catch((err) => console.log(err));
});
