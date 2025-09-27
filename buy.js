document.querySelectorAll('.puzzle-buy-btn').forEach(button => {
    button.addEventListener('click', () => {
        const product = {
            name: button.dataset.name,
            price: parseFloat(button.dataset.price),
            image: button.dataset.image,
            qty: 1
        };

        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        const existing = cart.find(item => item.name === product.name);
        if (existing) {


            existing.qty += 1;
        } else {
            cart.push(product);
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        alert("✅ Product added to cart!");
    });
});