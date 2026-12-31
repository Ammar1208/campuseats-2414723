# 2414723 · BICS 3301 · Section 2 
Live: https://campuseats-2414723.web.app

## Vendors
| Matric  | Shop                 |
|---------|----------------------|
| 2414723 | Kafe Mahallah Uthman |
| 2410995 | Kafe Mahallah Ali    |
| 2415805 | Kafe Mahallah siddiq |

## Offline behaviour
| Request | Handled by | Strategy | Why |
|---|---|---|---|
| App shell (HTML, JS, CSS) | Precache | Precache | Opens instantly, offline |
| Page URLs (/, /vendor/:id) | navigateFallback | index.html | React Router draws the correct page from one file |
| /__/auth/ (Google sign-in) | Denylist | Network only | Sign-in needs the real Firebase page |
| Menu photos (links) | menu-images | Cache first | Photos rarely change, and this saves mobile data |
| Firestore and Auth | Not the worker | (Week 11) | Firestore has its own offline cache |
| Favourite heart icons (SVG) | Precache | Precache | Shows offline |
| Favourites data | Not the worker | Firestore (Week 11) | It is user data, not a file |
| Firestore data | Firestore local cache | Read from IndexedDB, writes queued | Menus and orders work without a signal |

## Offline checklist
- [ ] Visit home and one vendor online, go offline, reload: menus show
- [ ] Place an order offline: the cart empties and "Waiting to send" shows
- [ ] Reconnect: the label disappears and the order is in the Firestore console
- [ ] Offline, Log in and Register are disabled with a message
- [ ] Vendor adds a menu item offline: it syncs when back online

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.