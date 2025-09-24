// Nathan Vong
// U07506458

// Function Definitions
function getCategoryDiscount(category) {
    switch (category) {
        case "gear":
            return 0.10;
        case "apparel":
            return 0.15;
        case "snacks":
            return 0.08;
        case "access":
            return 0.05;
        default:
            return 0;
    }
}

function priceAfterCategoryDiscount(product) {
    return product.price * (1 - getCategoryDiscount(product.category));
}

function findProductById(id) {
    for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            return products[i];
        }
    }
    return null;
}

function lineItemTotal(cartItem) {
    let product = findProductById(cartItem.productId);
    if (product) {
        return cartItem.qty * priceAfterCategoryDiscount(product);
    } else {
        return 0;
    }
}

function orderSubtotal(cart) {
    let subtotal = 0;
    for (let item of cart) {
        subtotal += lineItemTotal(item);
    }
    return subtotal;
}

function customerAdjustmentRate(customerType) {
    switch (customerType) {
        case "regular":
            return 0;
        case "student":
            return 0.03;
        case "member":
            return 0.05;
        case "vip":
            return 0.10;
        default:
            return 0;
    }
}

function orderTotal(cart, customerType) {
    return orderSubtotal(cart) * (1 - customerAdjustmentRate(customerType));
}

function formatCurrency(amount) {
    return "$" + amount.toFixed(2);
}

function printReceipt(cart, customerType) {
    for (let item of cart) {
        let name = findProductById(item.productId).name;
        let qty = item.qty;
        let discountedUnit = priceAfterCategoryDiscount(findProductById(item.productId));
        let lineTotal = lineItemTotal(item);
        console.log(`${name} (x${qty} @ ${formatCurrency(discountedUnit)}) = ${formatCurrency(lineTotal)}`);
    }
    let subtotal = orderSubtotal(cart);
    let customerDiscount = customerAdjustmentRate(customerType);
    let total = orderTotal(cart, customerType);
    console.log(`Subtotal: ${formatCurrency(subtotal)}`);
    console.log(`Customer Discount(${customerType}): ${customerDiscount * 100}%`)
    console.log(`Total: ${formatCurrency(total)}`);
}

// Esports Arena catalog (price per unit)
const products = [
  { id: 201, name: "Pro Mouse (wired)",   category: "gear",    price: 39.99 },
  { id: 202, name: "Team Jersey",         category: "apparel", price: 49.5  },
  { id: 203, name: "Energy Drink 6-pack", category: "snacks",  price: 12.0  },
  { id: 204, name: "Arena Day Pass",      category: "access",  price: 15.0  },
  { id: 205, name: "Switchable Keycaps",  category: "gear",    price: 19.0  }
];

// Example cart (product & quantity)
const cart = [
  { productId: 202, qty: 1 },
  { productId: 203, qty: 2 },
  { productId: 204, qty: 1 },
  { productId: 205, qty: 1 }
];

// Try: "regular", "student", "member", or "vip"
const customerType = "member";

// function call
printReceipt(cart, customerType);