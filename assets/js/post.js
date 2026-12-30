const PostsCards = document.querySelector("#PostsCards");

async function read() {
  let users = await getusers();
  let posts = await getPosts();

  console.log(users, posts);
  PostsCards.innerHTML = `
  ${posts
    .map((post) => {
    //   console.log(post.userId);

      let user = users.find((user) => user.id == post.userId);
      //   console.log(user);
      return `<div class="card">
            <h2>${post.title}</h2>
            <div class="card_content">
              <p class="userName"><i class="fa-regular fa-user"></i> ${user.firstName} ${user.lastName} </p>
              <p>${post.body.slice(0, 150)} ....
              </p>
              <p class="likes"><i class="fa-regular fa-thumbs-up"></i>${post.reactions.likes}</p>
              <a href="./view-details.html?id=${post.id}" class="viewDetails">View Details <i
                  class="fa-solid fa-right-long"></i></a>
            </div>
          </div>
        `;
    })
    .join("")}
`;
}

read();

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});
