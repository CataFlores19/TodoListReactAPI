import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import TodoList from './components/TodoList';

const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(<TodoList />);
