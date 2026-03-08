# React Hooks Task Manager Lab

A React application built to demonstrate the use of modern React hooks like `useContext`, `useRef`, and `useId` for managing a task list with add, complete, and search functionalities.

## Description

This project is a task manager that allows users to:
- Add new tasks using a form with unique IDs for accessibility (`useId`).
- Mark tasks as completed or undo them (`useContext` for global state).
- Search and filter tasks dynamically (`useRef` for input reference).

The app uses a JSON server as a mock backend to persist data.

## Visuals

![Task Manager Screenshot](./public/Screenshot%202026-03-08%20193249.png)

## Installation

1. Fork and clone the repository from GitHub.
2. Navigate to the project directory.
3. Install dependencies:
   ```sh
   npm install
   ```

## Usage

### Start the React App
```sh
npm run dev
```
Opens the app on `http://localhost:5173`.

### Start the Backend
```sh
npx json-server db.json -p 6001
```
Runs the mock API on `http://localhost:6001`.

### Run Tests
```sh
npm run test
```
Executes the Vitest test suite.

### Features
- **Add Task**: Enter a task in the form and submit to add it to the list.
- **Complete Task**: Click the "Complete" button to mark a task as done; click "Undo" to revert.
- **Search Tasks**: Type in the search bar to filter tasks by title (case-insensitive).

## Support

If you encounter issues, check the following:
- Ensure Node.js and npm are installed.
- Verify ports 5173 and 6001 are available.
- Use React DevTools for debugging state.

For further help, open an issue on GitHub.

## Roadmap

Future enhancements could include:
- User authentication
- Task categories or priorities
- Persistent storage with a real database
- Mobile responsiveness

## Contributing

Contributions are welcome! Please follow these steps:
1. Create a feature branch.
2. Make changes and add tests.
3. Submit a pull request.

Ensure code follows React best practices and includes comments.

## Authors and Acknowledgments

- Built as part of a React hooks learning lab.
- Thanks to the React team for excellent documentation.

## License

This project is for educational purposes. See LICENSE for details.

## Project Status

Completed lab project with all features implemented and tested.