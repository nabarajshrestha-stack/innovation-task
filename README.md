# Aadim Innovation — Beginner React Project

A simple one-page website built with **React** and **Vite**.  
The goal of this project is to learn how React components work by reading small, well-commented files.

---

## 1. How to run the project

Open a terminal in this folder and run:

```bash
npm install     # only the first time (downloads dependencies)
npm run dev     # starts the development server
```

Then open the link shown in the terminal, usually:

```
http://localhost:5173/
```

To let other devices on the same Wi-Fi open it:

```bash
npm run dev -- --host
```

Vite will print a **Network** URL like `http://192.168.x.x:5173/`.

To stop the server, press `Ctrl + C` in the terminal.

---

## 2. What is React?

React lets you build a webpage out of small pieces called **components**.

- A **component** is a JavaScript function that returns **JSX** (HTML-like code).
- You can reuse a component anywhere, like `<Header />` or `<Contact />`.
- **Props** are inputs passed to a component, like `<SectionHeading title="Contact" />`.
- **State** is data that can change while the page is open, created with `useState`.

That's almost everything this project uses!

---

## 3. Project structure

```
my-react-app/
├── index.html                  # The single HTML page Vite loads
├── package.json                # Project info and scripts
├── vite.config.js              # Vite settings
└── src/
    ├── main.jsx                # Entry point: puts <App /> into index.html
    ├── App.jsx                 # Main page: combines all components
    ├── index.css               # Global styles, colors and resets
    ├── App.css                 # Styles for each section of the page
    ├── Header.jsx              # Top navigation bar
    └── components/
        ├── Hero.jsx            # Big welcome section
        ├── Contact.jsx         # Contact form with state
        ├── SectionHeading.jsx  # Reusable heading (shows how props work)
        └── Footer.jsx          # Bottom footer
```

---

## 4. The page, section by section

| Component | What it shows | New concept |
|---|---|---|
| `Header` | Logo and navigation links | Reusable component |
| `Hero` | Title, description and button | JSX and CSS classes |
| `SectionHeading` | Small label + title + subtitle | Props |
| `Contact` | Form with name, email, message | `useState`, events, forms |
| `Footer` | Copyright and links | Dynamic year with JavaScript |

`App.jsx` simply places these components in order:

```jsx
<Header />
<main>
  <Hero />
  <Contact />
</main>
<Footer />
```

---

## 5. Try editing things

Good first exercises:

1. **Change text** — open `Hero.jsx` and edit the heading or description.
2. **Change colors** — open `index.css` and change `--primary` to another color.
3. **Add a new section** — create `src/components/About.jsx`, export a function, then import and use it in `App.jsx`.
4. **Use props** — give `SectionHeading` a different `title` or `subtitle`.
5. **Add a form field** — add a "Phone" input in `Contact.jsx` and a `phone: ''` key in the form state.

---

## 6. Useful commands

```bash
npm run dev       # run the site locally (with auto-reload)
npm run build     # create a production build in the dist/ folder
npm run preview   # preview the production build
npm run lint      # check code for common mistakes
```

---

## 7. Notes

- This is a **single-page website**. All navigation links use `#home` and `#contact` to scroll to sections on the same page.
- The contact form currently only shows a success message on screen. It does **not** send email yet. To make it real, connect it to a backend or a service like Formspree.
