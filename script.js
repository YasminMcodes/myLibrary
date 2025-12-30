let myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = false;
    this.id = crypto.randomUUID();
    this.info = function () {
        return `${this.title} by ${this.author}, ${this.pages} pages, read: ${this.read}`
    }
}

function addBook(title, author, pages, read) {
    title = prompt("Enter book title:");
    author = prompt("Enter author name:");
    pages = prompt("Enter number of pages:");

    book = new Book(title, author, pages, read);
    myLibrary.push(book);
    displayBooks();
}

function displayBooks() {
    const ul = document.getElementById("List");
    ul.innerHTML = "";
    myLibrary.forEach(myBook => {
        const li = document.createElement("li");
        li.dataset.id = myBook.id
        li.innerHTML = `
   <strong>${myBook.title}</strong><br>
    <div class="book-info">
        <span>Author: ${myBook.author}<br></span>
        <span>Pages: ${myBook.pages}<br></span>
    </div>
    <div class="card-actions">
        <div class="read-toggle ${myBook.read ? "active" : ""}">
            <span class="read-text">${myBook.read ? "YES" : "NO"}</span>
            <div class="switch">
              <div class="knob"></div>
            </div>
          </div>
        <button class="remove-btn"> Remove </button>
    </div>
  `;
        ul.appendChild(li);
    });

}

const ul = document.getElementById("List");
ul.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;

    const bookId = li.dataset.id;

    if (e.target.classList.contains("remove-btn")) {
        removeBook(bookId);
    }

    if (e.target.closest(".read-toggle")) {
        toggleRead(bookId);
    }
});

const btn = document.getElementById("add-book-btn");
const bookDialog = document.getElementById("book-dialog");
btn.addEventListener("click", () => {
    bookDialog.showModal();
});

function removeBook(id) {
    myLibrary = myLibrary.filter(book => book.id !== id);
    displayBooks();
}
function toggleRead(id) {
    const book = myLibrary.find(book => book.id === id);
    if (!book) return;

    book.read = !book.read;
    displayBooks();
}

const bookForm = document.getElementById("book-form");
bookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(bookForm);
    const title = formData.get("title");
    const author = formData.get("author");
    const pages = formData.get("pages");
    const newBook = new Book(title, author, pages); // read defaults to false
    myLibrary.push(newBook);

    displayBooks();

    bookDialog.close(); // close dialog
    bookForm.reset();

})

document.getElementById("cancel-btn").addEventListener("click", () => {
  bookDialog.close();
});