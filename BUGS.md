Cart Bugs Fixed (js/cart.js)

1. Global cart array initialization
- What the user sees: Browser console shows a SyntaxError and the cart does not work at all.
- Cause in the code: Missing equals sign (=) in `const cart [];`.
- Fix: Changed to `const cart = [];`.
- How I found it: Checked the browser console error when loading the page.

2. Finding item by ID in addToCart
- What the user sees: Adding a product assigns/matches the wrong ID or behaves unexpectedly.
- Cause in the code: Used single assignment operator (=) in `item.id = product.id` instead of strict equality (`===`) inside `cart.find(...)`.
- Fix: Changed to `const existing = cart.find(item => item.id === product.id);`.
- How I found it: Reviewed the `addToCart` lookup condition and tested adding products.

3. Incrementing item quantity in addToCart
- What the user sees: Adding the same product again keeps its quantity (`qty`) as 1 instead of increasing it.
- Cause in the code: Wrote `existing.qty + 1;` without assigning the updated value back to `existing.qty`.
- Fix: Updated to `existing.qty += 1;`.
- How I found it: Added the same item multiple times and checked the quantity value.

4. Removing item in removeFromCart
- What the user sees: Removing one item can remove items after it, or calling `removeFromCart("P99")` for a non-existent ID removes the last item.
- Cause in the code: `cart.splice(index)` removed elements from `index` to the end, and when `index` was `-1`, `splice(-1)` spliced the last element.
- Fix: Checked `if (index !== -1)`, used `cart.splice(index, 1)`, and called `renderCart()`.
- How I found it: Tested removing a product and also tested removing a non-existent ID (`P99`).

5. Loop boundary in getCartTotal
- What the user sees: Console throws a `TypeError` when calculating the cart total.
- Cause in the code: Loop condition used `i <= cart.length`, reading one index past the end of the array (`undefined`).
- Fix: Changed loop condition to `i < cart.length`.
- How I found it: Checked the console error during total calculation.

6. Total item count in renderCart
- What the user sees: Cart badge shows number of distinct entries (`cart.length`) instead of total quantity of items.
- Cause in the code: Set `cart-count` text to `cart.length` instead of summing `item.qty`.
- Fix: Calculated total items with `cart.reduce((sum, item) => sum + item.qty, 0)` and updated `cart-count`.
- How I found it: Added multiple quantities of items and compared the cart count with total units.
-