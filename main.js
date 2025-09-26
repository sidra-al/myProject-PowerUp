let slides = document.querySelectorAll('.slide');
let dots = document.querySelectorAll('.dot');
let current = 0;

function showSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active-dot');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active-dot');
}

function showNextSlide() {
    showSlide(current + 1);
}

function showPrevSlide() {
    showSlide(current - 1);
}

document.querySelector('.next-btn').addEventListener('click', showNextSlide);
document.querySelector('.prev-btn').addEventListener('click', showPrevSlide);


setInterval(showNextSlide, 2000);
// -----------------------------------------------------------------------------------

const slider = document.querySelector('.needs-slider');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

prevBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -200, behavior: 'smooth' });
});

nextBtn.addEventListener('click', () => {
    slider.scrollBy({ left: 200, behavior: 'smooth' });
});
// ----------------------------------------------------------------------------------


function scrollCarousel(button, direction) {
    const carousel = button.closest('.carousel-wrapper, .new-wrapper').querySelector('.bestsellers-container, .new-container');
    const scrollAmount = 250;
    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}
// --------------------------------------------------------------------------------------
fetch('./nav.html')
    .then(response => response.text())
    .then(data => {
        document.body.insertAdjacentHTML('afterbegin', data);
    });
//-----------------------------------------------------------------------------------// منتجات وهمية
const fakeCart = [{
        name: "Animal Puzzle",
        price: 12.99,
        image: "./imges/بزل.jpg",
        quantity: 1
    },
    {
        name: "Alphabet Puzzle",
        price: 9.99,
        image: "./imges/بزل.jpg",
        quantity: 2
    },
    {
        name: "3D Puzzle Cube",
        price: 14.5,
        image: "./imges/بزل.jpg",
        quantity: 1
    }
];

// حفظها في localStorage (مرة وحدة فقط)
if (!localStorage.getItem("cart")) {
    localStorage.setItem("cart", JSON.stringify(fakeCart));
}

// عرض المنتجات
const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const tableBody = document.getElementById("cart-items");
let total = 0;

cartItems.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const row = document.createElement("tr");
    row.innerHTML = `
    <td><img src="${item.image}" alt="${item.name}" style="width:80px; border-radius:8px;"><br>${item.name}</td>
    <td>$${item.price.toFixed(2)}</td>
    <td>
      <button class="qty-btn" data-index="${index}" data-action="decrease">➖</button>
      <span class="qty-value">${item.quantity}</span>
      <button class="qty-btn" data-index="${index}" data-action="increase">➕</button>
    </td>
    <td>$${itemTotal.toFixed(2)}</td>
    <td><button class="remove-btn" data-index="${index}">🗑️</button></td>
  `;
    tableBody.appendChild(row);
});

document.getElementById("cart-total").innerText = `$${total.toFixed(2)}`;

// تعديل الكمية
document.querySelectorAll(".qty-btn").forEach(btn => {
    btn.addEventListener("click", e => {
        const index = e.target.dataset.index;
        const action = e.target.dataset.action;

        if (action === "increase") {
            cartItems[index].quantity += 1;
        } else if (action === "decrease" && cartItems[index].quantity > 1) {
            cartItems[index].quantity -= 1;
        }

        localStorage.setItem("cart", JSON.stringify(cartItems));
        location.reload();
    });
});

// حذف منتج
document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
        const index = e.target.dataset.index;
        cartItems.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cartItems));
        location.reload();
    });
});

// تحديث عداد السلة
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartCountElement = document.getElementById("cart-count");
    if (cartCountElement) {
        cartCountElement.textContent = cart.length;
    }
}

document.addEventListener("DOMContentLoaded", updateCartCount);
//-------------------------------------------------------------