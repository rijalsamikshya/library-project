class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.available = true; // true = available, false = borrowed
    }
}

let library = [];

// Add book to library
function addBook() {
    let id = document.getElementById('id').value.trim();
    let title = document.getElementById('title').value.trim();
    let author = document.getElementById('author').value.trim();

    if (!id || !title || !author) {
        alert("All fields are required!");
        return;
    }

    // Check duplicate ID
    if (library.some(b => b.id === id)) {
        alert("Book ID already exists!");
        return;
    }

    let book = new Book(id, title, author);
    library.push(book);

    displayBooks();
    clearForm();
}

// Borrow book
function borrowBook(id) {
    let book = library.find(b => b.id === id);
    if (book) {
        if (book.available) {
            book.available = false;
            alert(`You borrowed "${book.title}"`);
        } else {
            alert("Book is already borrowed!");
        }
    }
    displayBooks();
}

// Return book
function returnBook(id) {
    let book = library.find(b => b.id === id);
    if (book) {
        if (!book.available) {
            book.available = true;
            alert(`You returned "${book.title}"`);
        } else {
            alert("Book was not borrowed!");
        }
    }
    displayBooks();
}

// Delete book
function deleteBook(id) {
    library = library.filter(b => b.id !== id);
    displayBooks();
}

// Search book by title
function searchBook() {
    let query = document.getElementById('search').value.toLowerCase();
    let filtered = library.filter(b => b.title.toLowerCase().includes(query));
    displayBooks(filtered);
}

// Display books in table
function displayBooks(booksArray = library) {
    let table = document.getElementById('bookTable');
    table.innerHTML = `<tr>
        <th>ID</th><th>Title</th><th>Author</th><th>Status</th><th>Actions</th>
    </tr>`;

    booksArray.forEach(book => {
        let row = table.insertRow();
        row.insertCell(0).innerText = book.id;
        row.insertCell(1).innerText = book.title;
        row.insertCell(2).innerText = book.author;
        row.insertCell(3).innerText = book.available ? "Available" : "Borrowed";

        let actions = row.insertCell(4);
        actions.innerHTML = `
            <button onclick="borrowBook('${book.id}')">Borrow</button>
            <button onclick="returnBook('${book.id}')">Return</button>
            <button onclick="deleteBook('${book.id}')">Delete</button>
        `;
    });
}

// Clear input fields
function clearForm() {
    document.getElementById('id').value = '';
    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
}