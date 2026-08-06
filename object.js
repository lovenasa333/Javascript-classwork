const shoppingCart = {
  cartItems: [],

  // Add a new item to the cart
  addItem(name, price, quantity) {
    this.cartItems.push({
      name,
      price,
      quantity
    });

    console.log(`${quantity} ${name}(s) added to the cart.`);
  },

  // Calculate the total cost of all items
  calculateTotal() {
    return this.cartItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  },

  // Display all items in the cart
  displayCart() {
    if (this.cartItems.length === 0) {
      console.log("Your cart is empty.");
      return;
    }

    console.log("Shopping Cart:");
    this.cartItems.forEach((item, index) => {
      console.log(
        `${index + 1}. Name: ${item.name}, Price: ₦${item.price}, Quantity: ${item.quantity}`
      );
    });
  },

  // Checkout the cart
  checkout() {
    if (this.cartItems.length === 0) {
      console.log("Your cart is empty.");
      return;
    }

    const total = this.calculateTotal();
    console.log(`Total amount to be paid: ₦${total}`);

    this.clearCart();
    console.log("Checkout successful. Cart has been cleared.");
  },

  // Return all cart items
  getCartItems() {
    return this.cartItems;
  },

  // Clear the cart
  clearCart() {
    this.cartItems = [];
  }
};

// Example Usage
shoppingCart.addItem("Keyboard", 25000, 2);
shoppingCart.addItem("Mouse", 10000, 1);
shoppingCart.addItem("Monitor", 80000, 1);

shoppingCart.displayCart();

console.log("Total:", shoppingCart.calculateTotal());

console.log("Cart Items:", shoppingCart.getCartItems());

shoppingCart.checkout();

shoppingCart.displayCart();