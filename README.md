# Task Tracker

## About

Task Tracker is a simple single-page task management application built with Next.js and React. Users can create tasks, change their status, delete tasks, filter the task list, and keep tasks saved in the browser using localStorage.

## Features

- Display tasks from an array of JavaScript objects
- Add tasks with title, description, and priority
- Mark tasks as completed or pending
- Delete tasks
- Calculate total, completed, and pending statistics from state
- Filter tasks by All, Pending, or Completed
- Persist tasks in browser localStorage
- Conditional rendering for task status and empty lists
- Responsive layout for desktop, tablet, and mobile

## Tech Stack

- Next.js
- React
- JavaScript
- CSS

## Getting Started

1. Install Node.js if it is not already installed.
2. Open this project folder in a terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local address shown in the terminal, usually `http://localhost:3000`.

To create a production build:

```bash
npm run build
npm run start
```

## What I Learned

- React components
- Props
- useState
- useEffect
- Event handling
- Conditional rendering
- Rendering lists with `map()`
- Filtering arrays with `filter()`
- Immutable state updates
- Parent → child communication
- Client Components in Next.js
- Browser localStorage
- `JSON.stringify()` and `JSON.parse()`

## Future Improvements

- Edit existing tasks
- Search tasks
- Add due dates and categories
- Add a progress bar
- Add confirmation before deleting a task
