# Todo Web App

A modern, responsive todo application built with React, TypeScript, and Vite. This app allows users to manage their tasks efficiently with features like adding, editing, deleting, searching, and filtering todos. It also includes a dark mode toggle for better user experience.

## Features

- **Add Todos**: Quickly add new tasks to your list.
- **Toggle Completion**: Mark tasks as complete or incomplete.
- **Edit Todos**: Update task descriptions inline.
- **Delete Todos**: Remove tasks you no longer need.
- **Search Functionality**: Search through your todos by task text.
- **Filter Options**: Filter todos by all, completed, or pending status.
- **Dark Mode**: Toggle between light and dark themes.
- **Responsive Design**: Works seamlessly on desktop and mobile devices.

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM (prepared for future multi-page features)
- **Linting**: ESLint

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/todo-web-app.git
   cd todo-web-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## Usage

- **Adding a Todo**: Click the "+" button at the bottom right to add a new task.
- **Completing a Todo**: Click the checkbox next to a task to mark it as complete.
- **Editing a Todo**: Click the edit icon on a task to modify its text.
- **Deleting a Todo**: Click the delete icon to remove a task.
- **Searching**: Use the search bar to find specific tasks.
- **Filtering**: Use the filter buttons to view all, completed, or pending tasks.
- **Dark Mode**: Click the sun/moon icon in the navbar to toggle themes.

## Scripts

- `npm run dev`: Start the development server.
- `npm run build`: Build the project for production.
- `npm run lint`: Run ESLint to check for code issues.
- `npm run preview`: Preview the production build locally.

## Project Structure

```
src/
├── components/
│   ├── AddItemButton.tsx    # Button to add new todos
│   ├── NoteModal.tsx        # Modal for adding/editing todos
│   ├── SearchBar.tsx        # Search input component
│   ├── TodoItem.tsx         # Individual todo item component
│   └── TodoList.tsx         # List of todos with filtering
├── pages/
│   ├── Home.tsx             # Main page displaying todos
│   └── NavBar.tsx           # Navigation bar with logo and dark mode toggle
├── App.tsx                  # Main app component
├── main.tsx                 # Entry point
└── index.css                # Global styles
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
globalIgnores(["dist"]),
{
files: ["**/*.{ts,tsx}"],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs["recommended-typescript"],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ["./tsconfig.node.json", "./tsconfig.app.json"],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
]);

```

```
