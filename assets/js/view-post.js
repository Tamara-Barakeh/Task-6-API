const viewPostContainer = document.querySelector("#viewPostContainer");
const viewPostComments = document.querySelector("#comments");

let search = window.location.search;
const params = new URLSearchParams(search);
// console.log(params.get("id"));
const id = params.get("id");

async function getComments(id) {
  let comments = await fetch(`https://dummyjson.com/posts/${id}/comments`);
  comments = await comments.json();
  return comments.comments;
}

// console.log(getComments(id));

async function viewPost() {
  let post = await getPost(id);
  let user = await getUser(post.userId);
  let comments = await getComments(id);
  console.log(post);
  console.log(user);
  console.log(comments);

  viewPostContainer.innerHTML =
    `
   <div class="contentPosts">
                    <h2>${post.title}</h2>
                    <div class="viewPostContent">
                        <p class="userName"><i class="fa-regular fa-user"></i> ${user.firstName} ${user.lastName}</p>
                        <p class="tags"><i class="fa-solid fa-tags"></i> ${post.tags.join(", ")}</p>
                        <p>${post.body}

                        </p>
                        <div class="postLikesManage">
                            <div class="postLikes">
                                <p class="likes"><i class="fa-solid fa-thumbs-up"></i>${post.reactions.likes}</p>
                                <p class="likes"><i class="fa-solid fa-thumbs-down"></i> ${post.reactions.dislikes}</p>
                                <p class="likes"><i class="fa-solid fa-eye"></i> ${post.views}</p>
                            </div>
                            <div class="managePost">
                                <p><a href="./edit-post.html?id=${id}" class="editbtn" id="editBtn"><i
                                            class="fa-regular fa-pen-to-square"></i></a></p>
                                <p><button class="deletebtn" id="deleteBtn" onclick="deletePost(${id})"><i
                                            class="fa-solid fa-trash-can"></i></button></p>
                            </div>
                        </div>


                        <h2><i class="fa-solid fa-comments"></i> Comments</h2>

                        <div class="comments" id="comments">` +
    comments
      .map((comment) => {
        return `<div class="commentCard">
                                    <div class="commentHeader">
                                        <div class="commentUser">
                                            <i class="fa-regular fa-user"></i>
                                            <div>
                                                <h3>${comment.user.fullName}</h3>
                                                <span>@${comment.user.username}</span>
                                            </div>
                                        </div>

                                        <p class="commentLikes">
                                            <i class="fa-regular fa-thumbs-up"></i> ${comment.likes}
                                        </p>
                                    </div>

                                    <p class="commentBody">
                                        ${comment.body}
                                    </p>
                                </div>
                            `;
      })
      .join("");
}
viewPost();

const deletePost = (id) => {
  fetch(`https://dummyjson.com/posts/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
    },
  })
    .then((res) => res.json())
    .then((res) => {
      console.log(res);
      window.location.href = "/index.html";
    })
    .catch((err) => console.log(err));
};
