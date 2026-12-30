const addPostForm = document.querySelector("#addPostForm");

fillSelect();

addPostForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const newPost = {
    userId: userID.value,
    title: title.value,
    body: body.value,
  };
  //   console.log(newPost);
  fetch(" https://dummyjson.com/posts/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(newPost),
  })
    .then((res) => res.json())
    .then((res) => {
      console.log(res);
      window.location.href = "/index.html";
    })
    .catch((err) => console.log(err));
});
