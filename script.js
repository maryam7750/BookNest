
/* =================================
   1. BOOK DATA
================================= */

const books = [
    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        price: 15,
        category: "Self Development",
        image: "images/book1.jpg",
        description: "A book about building good habits."
    },
    {
        id: 2,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 20,
        category: "Finance",
        image: "images/book2.jpg",
        description: "A book about financial education."
    },
    {
        id: 3,
        title: "The Power of Now",
        author: "Eckhart Tolle",
        price: 18,
        category: "Personal Growth",
        image: "images/book3.jpg",
        description: "A book about living in the present."
    }
];


/* =================================
   2. LOGIN PAGE
================================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if (email === "" || password === "") {
            alert("Please fill all fields!");
            return;
        }

        localStorage.setItem("userEmail", email);

        alert("Login successful!");

        window.location.href = "home.html";

    });

}


/* =================================
   3. HOME PAGE
================================= */



/* =================================
   4. BOOKS PAGE
================================= */

const booksContainer = document.getElementById("booksContainer");

function displayBooks(bookList) {

    if (!booksContainer) return;

    booksContainer.innerHTML = bookList.map(book => `

        <div class="book-card">

            <img src="${book.image}" alt="${book.title}">

            <h3>${book.title}</h3>

            <p>${book.author}</p>

            <p>$${book.price}</p>

            <button onclick="viewDetails(${book.id})">
                Details
            </button>

            <button onclick="addToCart(${book.id})">
                Add to Cart
            </button>

        </div>

    `).join("");

}

displayBooks(books);


/* =================================
   5. SEARCH BOOKS
================================= */

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function() {

        const searchValue = this.value.toLowerCase();

        const filteredBooks = books.filter(book =>
            book.title.toLowerCase().includes(searchValue) ||
            book.author.toLowerCase().includes(searchValue)
        );

        displayBooks(filteredBooks);

    });

}


/* =================================
   6. BOOK DETAILS PAGE
================================= */

function viewDetails(id) {

    localStorage.setItem("selectedBook", id);

    window.location.href = "details.html";

}

const detailsContainer = document.getElementById("detailsContainer");

if (detailsContainer) {

    const selectedId = Number(
        localStorage.getItem("selectedBook")
    );

    const selectedBook = books.find(book => book.id === selectedId);

    if (selectedBook) {

        detailsContainer.innerHTML = `

            <img src="${selectedBook.image}" alt="${selectedBook.title}">

            <h1>${selectedBook.title}</h1>

            <p>Author: ${selectedBook.author}</p>

            <p>Category: ${selectedBook.category}</p>

            <p>Price: $${selectedBook.price}</p>

            <p>${selectedBook.description}</p>

            <button onclick="addToCart(${selectedBook.id})">
                Add to Cart
            </button>

        `;

    } else {

        detailsContainer.innerHTML = "<p>Book not found!</p>";

    }

}


/* =================================
   7. SHOPPING CART
================================= */

function getCart() {

    return JSON.parse(localStorage.getItem("cart")) || [];

}


function addToCart(id) {

    const cart = getCart();

    const existingBook = cart.find(item => item.id === id);

    if (existingBook) {

        existingBook.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Book added to cart!");

}


function displayCart() {

    const cartContainer = document.getElementById("cartContainer");

    if (!cartContainer) return;

    const cart = getCart();

    if (cart.length === 0) {

        cartContainer.innerHTML = "<h2>Your cart is empty!</h2>";

        return;

    }

    let total = 0;

    cartContainer.innerHTML = cart.map(item => {

        const book = books.find(book => book.id === item.id);

        if (!book) return "";

        const subtotal = book.price * item.quantity;

        total += subtotal;

        return `

            <div class="cart-item">

                <h3>${book.title}</h3>

                <p>Price: $${book.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Subtotal: $${subtotal}</p>

                <button onclick="removeFromCart(${book.id})">
                    Remove
                </button>

            </div>

        `;

    }).join("");

    cartContainer.innerHTML += `
        <h2>Total: $${total}</h2>
    `;

}


function removeFromCart(id) {

    let cart = getCart();

    cart = cart.filter(item => item.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

displayCart();


/* =================================
   8. ABOUT PAGE
================================= */

const aboutTitle = document.getElementById("aboutTitle");

if (aboutTitle) {

    aboutTitle.textContent = "About BookNest";

}


/* =================================
   9. LOGOUT
================================= */

function logout() {

    localStorage.removeItem("userEmail");

    window.location.href = "login.html";

}
