# Multi-Category To-Do Manager

A beautiful and functional React-based to-do list application with category management.

## Features

- ✅ Create, edit, and delete tasks
- 🏷️ Organize tasks by custom categories
- 🎨 Color-coded categories
- ✔️ Mark tasks as complete/incomplete
- 🔍 Filter tasks by category
- 💾 Persistent storage using localStorage
- 📱 Fully responsive design
- 🎯 Track completion statistics

## Installation

1. Extract the zip file
2. Navigate to the project directory:
   ```bash
   cd todo-manager
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Adding Tasks
1. Type your task in the input field
2. Select a category from the dropdown
3. Click "Add Task" or press Enter

### Managing Categories
1. Click "+ New Category" to create a new category
2. Enter a name and choose a color
3. Delete categories by clicking the × button (requires at least one category)

### Task Actions
- **Check/Uncheck**: Click the checkbox to mark tasks as complete
- **Edit**: Click the ✏️ icon to edit the task text
- **Delete**: Click the 🗑️ icon to remove the task

### Filtering
Use the category dropdown in the filter section to view tasks from specific categories or all categories.

## Technologies Used

- React 18
- CSS3
- LocalStorage API

## Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `build` folder.

## Browser Support

Works on all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

## License

MIT License - feel free to use this project however you'd like!
