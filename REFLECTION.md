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

# Week 7
## 8. Copy one rule from your firestore.rules and explain it line by line: who is allowed, and which condition stops everyone else.
This is my rule for deleting (cancelling) an order:

```
allow delete: if signedIn()
              && resource.data.studentUid == request.auth.uid
              && resource.data.status == 'Received';
```

The first line, signedIn(), checks that request.auth is not null, so someone who is not logged in is stopped straight away. The second line compares studentUid stored in the order with the uid of the person making the request, so only the student who placed the order can cancel it. This stops other students and also vendors, because their uid does not match. The third line checks that the status is still 'Received', so once the vendor has moved the order to Preparing, Ready or Collected, even the owner of the order cannot cancel it any more. All three conditions are joined with &&, so every one of them must be true. If any one is false, Firestore returns permission-denied. I tested this in the Rules Playground and the delete was denied once the order was Preparing.

## 9. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

| Collection | Who can read | Who can write |
|---|---|---|
| users | The user themselves, or an admin | Create: the user, only with role 'student'. Update: the user, but the role cannot change, or an admin (only an admin can change a role). Delete: admin only |
| vendors | Anyone for approved shops. The shop owner and admins can also read unapproved ones | Create: a signed-in applicant with approved: false, or an admin. Update: the owner (but not approved or ownerUid) or an admin. Delete: admin only |
| menu (vendors/{id}/menu) | Anyone, even without logging in | Only the owner of that shop or an admin |
| orders | The student who placed it, the vendor who owns the shop, or an admin | Create: the student, for their own uid, with status 'Received'. Update: the vendor (only the status field) or the student (only pickupTime, while Received). Delete: the student, only while Received |

## 10. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?
Hiding the buttons in React only changes what the page shows, and it runs in the browser, which the user controls. A student can open the browser console with F12, or write their own code, and call updateDoc on a menu item directly, without ever using my buttons. RoleRoute and the role checks in the Header only make the interface tidy for each role. What really stops the student is the Firestore Security Rules, because Google checks them on its servers for every request, no matter where the request comes from. My menu rule allows a write only if the user is an admin or if vendorOwner(vendorId) equals request.auth.uid, which is the owner of that shop. A student fails both checks, so Firestore returns permission-denied. I proved this in the Rules Playground, where a student updating a menu price was denied.

# Week 8
## 11. List your tests (at least 3). For each: what it checks, and what bug it would catch.
I have 12 passing tests. The validateCheckout tests check that a valid order has no errors, that every missing field gets an error, and that a pickup time like 23:15 is rejected; they would catch a bug where the form lets through an empty name or a pickup time outside 7:00 am to 10:00 pm. The MenuItemCard tests check that the name and price (RM 7.50) are shown, that clicking Add to cart calls onAdd with the item, and that a sold-out item has a disabled button; they would catch a card that shows the wrong price format or lets a student order something sold out. The ProtectedRoute tests check that a guest is sent to the login page and a signed-in user sees the page; they would catch a bug that exposes the Orders page to guests. My Favourites tests check that toggleFavourite adds, removes, returns the original list when toggled twice, and never changes the input array, they would catch a heart that duplicates items or mutates state.

## 12. Your deployment: the steps you ran, your live URL, and one problem you hit with its fix.
I ran npm run build, then firebase login, and firebase init hosting with the existing project campuseats-2414723, public directory dist, single-page app set to Yes. I added the firestore rules line to firebase.json and used npm run deploy to upload the app and my rules. My live URL is https://campuseats-2414723.web.app/. There's no issue/problem that I encounter and I already checked several things to make sure it runs correctly such as opening /orders directly in a new tab to confirm the rewrite works.

## 13. One decision from Weeks 5–8 you would make differently now, and why.
I put the cart, the favourites and their functions in one CartProvider, so every cart change created a new context value and re-rendered every component that reads it, including each menu card. I only noticed this when the Profiler showed all the cards re-rendering after I added a single item to the cart. I fixed most of it with useCallback, useMemo and by passing onAdd as a prop to memo(MenuItemCard), because a card that calls useCart() itself re-renders on every context change no matter what memo says. This worked, but it was extra work that a better structure would have avoided. Next time I would split favourites into its own context from the start, so that cart changes never touch components that only care about favourites. I would also pass data into small components as props from the beginning, instead of letting each card read the whole cart context.