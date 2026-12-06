# React Custom Hooks – useFetch

A simple React project demonstrating how to create and use a **custom hook (`useFetch`)** to fetch product data from an API.

## About the Project

In this project, I created a custom hook called `useFetch` that helps fetch data from an API and manage three important states:

- **data:** Stores the fetched product data.
- **loading:** Shows whether the data is still loading.
- **error:** Handles errors if something goes wrong while fetching data.

I used this hook in my main React component to display a list of products.

## API Used

I initially tried using the EscuelaJS API provided in the assignment, but it was not accessible due to a DNS issue. So, I used the Fake Store API as an alternative.

API: https://fakestoreapi.com/products

## Features

- Custom React hook using `useState` and `useEffect`.
- Fetches product data from an API.
- Displays a loading message while fetching data.
- Handles API errors.
- Displays products in a responsive card layout.
- Simple CSS styling.

## Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Fetch API

## Project Structure

```text
react-custom-hooks/
│
├── public/
│
├── src/
│   ├── hooks/
│   │   └── useFetch.js
│   │
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
│
├── package.json
└── README.md
```

## How to Run the Project

1. Clone this repository:

```bash
git clone YOUR_REPOSITORY_LINK
```

2. Open the project folder:

```bash
cd react-custom-hooks
```

3. Install dependencies:

```bash
npm install
```

4. Start the React application:

```bash
npm start
```

5. Open http://localhost:3000 in your browser.

## What I Learned

- How to create a custom hook in React.
- How to fetch API data using `fetch()`.
- How to manage loading, data and error states.
- How to use `useEffect` for API calls.
- How to reuse logic through custom hooks.

---

**Assignment:** Custom Hooks – `useFetch()`  
**Project:** React Custom Hooks

