const myLibary = [];

function Book(title, author, pages, status) {
  this.uid = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.status = status;
}

Book.prototype.toggleStatus = function () {
  this.status = !this.status;
};

Book.prototype.removeBook = function () {
  const index = myLibary.findIndex((item) => item.uid === this.uid);
  if (index !== -1) {
    myLibary.splice(index, 1);
  }
};

function addBookTolibary() {
  const titleInput = document.getElementById("title");
  const authorInput = document.getElementById("author");
  const pagesInput = document.getElementById("pages");
  const statusInput = document.getElementById("status");

  let title = titleInput.value;
  let author = authorInput.value;
  let pages = pagesInput.value;
  let status = statusInput.checked;

  if (!title || !author || !pages) {
    alert("Please fill all fields!");
    return;
  }

  let book = new Book(title, author, pages, status);
  myLibary.push(book);

  titleInput.value = "";
  authorInput.value = "";
  pagesInput.value = "";
  statusInput.checked = false;
}

function displayBook() {
  let bookSection = document.getElementById("book-section");
  bookSection.innerHTML = "";

  myLibary.forEach((book) => {
    let books = document.createElement("div");
    books.classList.add("books");

    let title = document.createElement("h4");
    title.textContent = `${book.title}`;

    let author = document.createElement("p");
    author.textContent = `${book.author}`;

    let pages = document.createElement("p");
    pages.textContent = ` ${book.pages}`;

    let readButton = document.createElement("button");
    readButton.classList.add("read-button");
    readButton.textContent = book.status ? "Read" : "Not Read";
    if (book.status) {
      readButton.classList.add("read-status");
    } else {
      readButton.classList.remove("read-status");
    }

    readButton.addEventListener("click", () => {
      book.toggleStatus();
      readButton.textContent = book.status ? "Read" : "Not Read";
      readButton.classList.toggle("read-status", book.status);
    });

    books.append(title, author, pages, readButton);
    bookSection.appendChild(books);
  });
}

const addBook = document.getElementById("addbook");
const formContainer = document.querySelector(".form-container");
addBook.addEventListener("click", () => {
  formContainer.classList.toggle("active");
});

const add = document.getElementById("add");
add.addEventListener("click", (e) => {
  e.preventDefault();
  addBookTolibary();
  displayBook();
  formContainer.classList.remove("active");
});
