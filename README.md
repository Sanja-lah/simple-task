# Simple Task – Todo Application (React)

A simple task management application built with React, focused on clean code structure and separation of concerns.

## Features
- Add, delete and toggle tasks
- Filter tasks (all / active / completed)
- Search tasks by text
- Persist tasks using localStorage
- Simulated async data loading
- Clear and reset tasks

## Tech Stack
- React
- JavaScript (ES6+)
- Custom React Hooks
- Vite

## Project Structure
- `useTodos` – handles todo data, side effects and persistence
- `useFilters` – manages UI filter and search state
- `useFilteredTodos` – derives filtered todo list using memoization

## What This Project Demonstrates
- Proper separation of data logic and UI logic
- Usage of custom hooks for scalability
- Controlled components and state management
- Refactoring for readability and maintainability

## How to Run Locally
```bash
npm install
npm run dev