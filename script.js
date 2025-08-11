// Event listener for all "Add to Cart" buttons
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const productId = this.getAttribute('data-id');
        const productName = this.getAttribute('data-name');
        const productPrice = parseFloat(this.getAttribute('data-price'));

        addToCart(productId, productName, productPrice);
    });
});

// Function to add item to cart and save to localStorage
function addToCart(id, name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Check if the product already exists in the cart
    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        // If it exists, increase the quantity
        existingProduct.quantity++;
    } else {
        // If it doesn't exist, add it to the cart
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Update the cart display
    displayCart();
}

// Function to display the cart
function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');

    // Clear the cart items
    cartItemsContainer.innerHTML = '';

    let totalPrice = 0;

    // Loop through each item in the cart and display it
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`;
        cartItemsContainer.appendChild(li);

        totalPrice += item.price * item.quantity;
    });

    // Update the total price
    totalPriceElement.textContent = totalPrice.toFixed(2);
}

// Call displayCart on page load to show current cart items
window.onload = function() {
    displayCart();
};
