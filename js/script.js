
let cartItems = [];

window.addToCart = function(productName) {
    cartItems.push(productName);

    updateCartCount();

    let message = document.getElementById("cart-message");

    message.innerText = productName + " added to cart!";
    message.classList.add("show");

    setTimeout(function() {
        message.classList.remove("show");
    }, 2000);
};

function updateCartCount() {
    document.getElementById("cart-count").innerText = cartItems.length;
}

window.viewCart = function() {
    if (cartItems.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Your Cart:\n\n";

    cartItems.forEach(function(item, index) {
        message += (index + 1) + ". " + item + "\n";
    });

    message += "\nEnter product number to remove.";
    message += "\nEnter 0 to clear the cart.";

    let choice = prompt(message);

    if (choice === null) {
        return;
    }

    let number = Number(choice);

    if (choice.trim() === "0") {
        clearCart();
    }
    else if (
        Number.isInteger(number) &&
        number >= 1 &&
        number <= cartItems.length
    ) {
        removeFromCart(number - 1);
    }
    else {
        alert("Invalid choice!");
    }
};

function removeFromCart(index) {
    let removedItem = cartItems.splice(index, 1);

    updateCartCount();

    alert(removedItem[0] + " removed from cart!");
}

function clearCart() {
    cartItems = [];

    updateCartCount();

    alert("Your cart is empty now!");
}

document.getElementById("contact-form").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been submitted successfully.");

    document.getElementById("contact-form").reset();

});
