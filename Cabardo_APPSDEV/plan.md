# To-Do List Application Plan

## Project goal
Create a simple, clean, and fully functional To-Do List application using separate files: `index.html`, `style.css`, and `script.js`.
The app should work by opening `index.html` in a browser and should store tasks in Local Storage so the list persists after refresh.

## Files created
- `index.html` — page structure and task input UI
- `style.css` — modern, minimal styling for desktop and mobile
- `script.js` — DOM logic for adding, completing, deleting, and saving tasks

## Features implemented
- Add new tasks using the input form
- Show an error message when the input is empty
- Display tasks in a clean list
- Toggle completed state by clicking task text
- Delete tasks using a delete button
- Save and load tasks from browser Local Storage

## Design approach
- Centered card layout with soft shadows and gentle colors
- Responsive form and task list for mobile screens
- Clear visual difference for completed tasks using line-through and muted text
- Button hover effects for polish

## How it works
1. `index.html` defines the page layout and loads the CSS and JavaScript.
2. `style.css` makes the UI look modern and responsive.
3. `script.js` manages task data, updates the HTML through DOM manipulation, and saves changes to Local Storage.

## Run instructions
1. Open `index.html` in your web browser.
2. Add tasks, click task text to mark complete, and use Delete to remove tasks.
3. Refresh the page to verify that tasks persist.
