# Comments CRUD App

A simple Express.js application demonstrating RESTful routing and CRUD (Create, Read, Update, Delete) operations for a comments system. This project is a lightweight web application that allows users to view, add, edit, and delete comments. It serves as a practical example of building a server-side rendered application using Node.js, Express, and EJS templating. The application uses an in-memory array to store data, making it easy to set up and test locally without requiring a database.

## Features

- **RESTful Architecture:** Follows standard RESTful conventions for managing comments.
- **CRUD Operations:**
  - **Create:** Add new comments with a username.
  - **Read:** View all comments or inspect a specific comment in detail.
  - **Update:** Edit existing comments.
  - **Delete:** Remove comments from the system.
- **Flash Messages:** Provides user feedback (success/error notifications) using `connect-flash` and `express-session`.
- **Method Override:** Allows the use of HTTP verbs such as PUT or DELETE in places where the client doesn't support it (like standard HTML forms).
- **Unique IDs:** Uses the `uuid` package to generate unique identifiers for each comment.
- **Server-Side Rendering:** Uses EJS (Embedded JavaScript) for dynamic HTML views.

## Technology Stack

- **Backend:** Node.js, Express.js
- **Templating Engine:** EJS
- **Middlewares:**
  - `express.urlencoded` & `express.json`: For parsing request bodies.
  - `method-override`: For overriding HTTP methods.
  - `express-session`: For managing user sessions.
  - `connect-flash`: For displaying flash messages.
- **Utilities:** `uuid` for generating unique IDs.

## Project Structure

```
Comments CRUD App/
├── public/           # Static assets (CSS, JS, images)
├── views/            # EJS templates
│   ├── partials/     # Reusable EJS components (headers, footers, etc.)
│   ├── edit.ejs      # Form to edit a comment
│   ├── index.ejs     # Displays all comments
│   ├── new.ejs       # Form to create a new comment
│   └── show.ejs      # Displays a single comment
├── index.js          # Main application file and routing
├── package.json      # Project dependencies and scripts
└── package-lock.json # Exact versions of installed dependencies
```

## Installation and Setup

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.

### Steps

1. **Clone or Download the Repository:**
   Open your terminal and navigate to the directory where you want to place the project.

2. **Navigate to the Project Directory:**
   ```bash
   cd "Comments CRUD App"
   ```

3. **Install Dependencies:**
   Run the following command to install all required packages listed in `package.json`:
   ```bash
   npm install
   ```

4. **Start the Server:**
   You can start the application by running:
   ```bash
   node index.js
   ```
   *Note: If you have `nodemon` installed globally, you can use `nodemon index.js` for automatic server restarts during development.*

5. **Access the Application:**
   Open your web browser and go to:
   ```
   http://localhost:3000
   ```

## API Routes

The application defines the following routes based on RESTful principles:

| HTTP Method | Route             | Description                                     |
| ----------- | ----------------- | ----------------------------------------------- |
| GET         | `/`               | Redirects to `/comments`                        |
| GET         | `/comments`       | Displays all comments (Index)                   |
| GET         | `/comments/new`   | Displays the form to create a new comment (New) |
| POST        | `/comments`       | Creates a new comment (Create)                  |
| GET         | `/comments/:id`   | Displays a specific comment by ID (Show)        |
| GET         | `/comments/:id/edit`| Displays the form to edit a comment (Edit)    |
| PATCH       | `/comments/:id`   | Updates a specific comment (Update)             |
| DELETE      | `/comments/:id`   | Deletes a specific comment (Destroy)            |
