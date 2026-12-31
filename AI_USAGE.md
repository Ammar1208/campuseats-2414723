# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): Gemini 
- What I asked for: Different between Git add, Git commit and Git push
- What I kept, changed or rejected, and why: None
- One thing the AI got wrong and how I fixed it: None

## Week 2
- Tool(s): Gemini
- What I asked for: Code for C3 Add to Cart
- What I kept, changed or rejected, and why: Changing the code for MenuItemCard, Header and App
- One thing the AI got wrong and how I fixed it: None

## Week 3
- Tool(s): Gemini
- What I asked for: help with the code
- What I kept, changed or rejected, and why: fix the code for app.jsx
- One thing the AI got wrong and how I fixed it: None

## Week 4
- Tool(s): Gemini
- What I asked for: explain hooks and routes
- What I kept, changed or rejected, and why: none
- One thing the AI got wrong and how I fixed it: none

## Week 5
- Tool(s): Claude
- What I asked for: Fix the code
- What I kept, changed or rejected, and why: fix code for app.jsx
- One thing the AI got wrong and how I fixed it: none

## Week 6
- Tool(s): Claude
- What I asked for: Fix the codes
- What I kept, changed or rejected, and why: fix code for cartProvider and etc.
- One thing the AI got wrong and how I fixed it: none

## Week 7
- Tool(s): Claude
- What I asked for: Step-by-step help with Week 7 Part B: user roles, the vendor dashboard, admin approval, Firestore security rules, the Rules Playground tests, my Favourites rule, the M2 screenshots.
- What I kept, changed or rejected, and why: I kept the lab code and rules. I added a /{path=**}/menu rule because my Favourites page uses a collection group query that the lab's nested menu rule does not cover. I added vendorOwnerUid to useAllMenuItems so orders placed from the Favourites page are not denied. I fixed the broken template string in VendorOrders that came from the PDF line wrap. I moved my favourites rule outside the orders block after I first pasted it inside it.
- One thing the AI got wrong and how I fixed it: The Playground test for "student changes own role" did not warn me that the uid must not be an admin. My first run said "allowed" because I used my own admin account. I fixed it by using a non-admin student uid, and then it was denied as expected.

## Week 8
- Tool(s): Claude
- What I asked for: Help with Week 8 Part B: memo, useCallback, useMemo and lazy loading, Vitest tests, Firebase Hosting deployment, my Favourites feature tests.
- What I kept, changed or rejected, and why: I changed MenuItemCard to take an onAdd prop instead of calling useCart(), because a component that reads the context re-renders on every cart change and memo would not help. I wrapped the item lists in useMemo in VendorPage and useAllMenuItems so the cards get the same objects between renders. I put toggleFavourite in src/features.js as a pure function and tested it. I mocked useAuth and wrapped the card in MemoryRouter in the MenuItemCard test, because my card uses both.
- One thing the AI got wrong and how I fixed it: The "break it on purpose" step told me to change '07:00' to '09:00', but all my tests still passed because none of them checked a time between 07:00 and 09:00. I changed the closing time to '12:00' instead, which made the valid-order test fail, and then put it back.

## Week 9
- Tool(s): Claude
- What I asked for: Step-by-step help with Week 9 Part B (manifest, service worker, install button, favourites shortcut).
- What I kept, changed or rejected, and why: I kept the suggested manifest, service worker, registerSW.js, useInstallPrompt hook and firebase.json header, and added the Install button to my Header. I added the shortcut icons from the lab files to public/icons/. I did not add the lab's 600px CSS block because my index.css already has a similar phone layout rule. For my feature (digit 3, favourites), I added a "My favourites" shortcut to /favourites, which needed no React changes because the page already existed.
- One thing the AI got wrong and how I fixed it: None

## Week 10
- Tool(s): Claude
- What I asked for: Step-by-step help with Week 10 Part B (Workbox, runtime caching, update prompt, favourites step).
- What I kept, changed or rejected, and why: I replaced my hand-written worker with vite-plugin-pwa, added ReloadPrompt and the README table, and changed the favourite heart from an emoji to precached SVG files.
- One thing the AI got wrong and how I fixed it: My Week 9 log draft from Claude said "shortcut icons" when they were app icons. I corrected it.

## Week 11
- Tool(s): Claude
- What I asked for: Step-by-step help with Week 11 Part B (offline persistence, online status, queued orders, offline favourites).
- What I kept, changed or rejected, and why: I added Firestore persistence, the offline banner and test, and queued orders and menu items. I left out the emulator import because I don't use emulators. Favourite hearts show "Waiting to sync" until the server has the change.
- One thing the AI got wrong and how I fixed it: None