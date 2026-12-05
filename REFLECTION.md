# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

## 1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
imperatively (plain DOM code) is like writing step-by-step instructions telling the browser how to change the UI while declaratively (React) is like we describe what the UI should look like based on the current state and React automatically handles the underlying DOM updates for us.

## 2. Why must a component name start with a capital letter?
React uses capitalization to distinguish custom components from native HTML elements. Lowercase names (like div or header) are treated as standard HTML tags, while capitalized names (like Header or VendorCard) are recognized as custom React components.

## 3. What does a fragment <>...</> do, and why not just use a <div>?
A fragment allows us to group multiple elements together to satisfy the rule that a component must return a single root element. Unlike a <div>, a fragment does not add an extra, unnecessary node to the actual DOM tree, which keeps our HTML clean and prevents it from messing up CSS layouts

## 4. Name one benefit of splitting the UI into small components.
Reusability (we can reuse the same component across different parts of our app) or maintainability (it is much easier to debug, test and update isolated pieces of code).

# Week 6
## 5. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.
When I click Place order, CheckoutForm's handleSubmit runs validate() and, if there are no errors, calls onPlaceOrder(values). That is handlePlaceOrder in CartPage, which calls placeOrders(user, cart, details) in services/orders.js. placeOrders groups the cart lines by vendorId and uses writeBatch to set one order document per vendor, with status 'Received' and serverTimestamp(), then commits. Back in CartPage, clearCart() empties the cart and navigate('/orders') opens the Orders page. There, useMyOrders already has a listener from subscribeToMyOrders, which is an onSnapshot query on where('studentUid', '==', uid). Firestore pushes the new snapshot to that listener, and its callback sorts the orders and calls setOrders. I never call setOrders myself because the listener is the only thing that updates the list, so the UI always matches the database.

## 6. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?
An order belongs to both a student and a vendor, so it doesn't fit under one vendor. As a top-level collection, I can get all of a student's orders with one query (studentUid), and a vendor can later query by vendorId. I copy vendorName and each item's name and price so the order is a snapshot of what was bought. If the shop later changes a price or renames or removes an item, the old order and its total stay correct. Firestore also has no joins, so copying means one read shows the whole order.

## 7. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
Favourites are stored at favourites/{uid} with one field, itemIds, an array of menu item ids. They are written with setDoc(..., { merge: true }) using arrayUnion/arrayRemove, so the document is created on the first favourite. The line that reads it live, in services/favourites.js, is:
onSnapshot(doc(db, 'favourites', uid), (snap) => onData(snap.exists() ? (snap.data().itemIds ?? []) : []), onError)
CartProvider subscribes to it in a useEffect and cleans up on logout.