const userNameSelect = document.querySelector("#userID");
const fillSelect = async () => {
  let users = await getusers();
  users.forEach((user) => {
    userNameSelect.innerHTML += `<option value="${user.id}">${user.firstName}</option>`;
  });
};
