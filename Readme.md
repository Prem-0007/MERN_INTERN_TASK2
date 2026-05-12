# React SPA Task Manager

A simple React Single Page Application (SPA) that connects with a REST API to perform CRUD operations on tasks.

## Features

- Create Task
- Read Tasks
- Update Task
- Delete Task
- Mark Task as Completed
- Loading & Error Handling
- React Hooks
- Axios API Calls

## Tech Stack

- React
- React Router DOM
- Axios
- CSS
- Node.js
- Express.js
- MongoDB

## Installation


git clone https://github.com/Prem-0007/MERN_INTERN_TASK2.git



cd frontend_task2


npm install


npm run dev


## Backend 

cd backend_task2 

npm install 

node index.mjs


## API Setup

Create api.js


import axios from "axios";  => used for connection

const API = axios.create({
  baseURL: "http://localhost:3000/api/tasks",
});

export default API;


## React Hooks Used

- useState
- useEffect

## Author

 Prem Kumar - mern intern
