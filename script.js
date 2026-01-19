const add = document.getElementById("addbook");
const form = document.querySelector(".form-Container");

add.addEventListener("click", () => {
  form.classList.toggle(".dak");
  form.classList.add(".dak");
});
