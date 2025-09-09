import React, { useState, useEffect } from "react";

const TodoList = () => {
    const [inputValue, setInputValue] = useState('');
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(false);
    const userName = 'cataflores19';

    // Crear usuario al cargar el componente incluye obtener todos
    useEffect(() => {
        createUser();
    }, []);

    // Crear usuario
    const createUser = async () => {
        try {
            const response = await fetch(`https://playground.4geeks.com/todo/users/${userName}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            
            if (response.ok) {
                console.log("Usuario creado exitosamente");
                loadTodos(); // Cargar tareas después de crear el usuario
            } else if (response.status === 400 || response.status === 409) {
                console.log("El usuario ya existe, cargando tareas existentes...");
                loadTodos(); // Cargar las tareas existentes del usuario
            } else {
                console.error("Error al crear usuario:", response.status);
                loadTodos(); // Intentar cargar tareas de todos modos
            }
        } catch (error) {
            console.error("Error al crear usuario:", error);
            loadTodos(); // Intentar cargar tareas de todos modos
        }
    };

    // Cargar tareas del servidor
    const loadTodos = async () => {
        setLoading(true);
        try {
            const response = await fetch(`https://playground.4geeks.com/todo/users/${userName}`);
            if (response.ok) {
                const data = await response.json();
                setTodos(data.todos || []);
            } else {
                console.error("Error al cargar tareas:", response.status);
            }
        } catch (error) {
            console.error("Error al cargar tareas:", error);
        } finally {
            setLoading(false);
        }
    };

    // Agregar nueva tarea
    const addTodo = async () => {
        if (inputValue.trim() === "") {
            alert("Debe ingresar un valor");
            return;
        }

        const newTask = {
            label: inputValue.trim(),
            is_done: false
        };

        try {
            const response = await fetch(`https://playground.4geeks.com/todo/todos/${userName}`, {
                method: "POST",
                body: JSON.stringify(newTask),
                headers: {
                    "Content-Type": "application/json"
                }
            });

            if (response.ok) {
                console.log("Tarea agregada exitosamente");
                setInputValue('');
                loadTodos(); // Recargar la lista de tareas
            } else {
                console.error("Error al agregar tarea:", response.status);
                alert("Error al agregar la tarea");
            }
        } catch (error) {
            console.error("Error al agregar tarea:", error);
            alert("Error al agregar la tarea");
        }
    };

    // Eliminar una tarea
    const deleteTodo = async (todoId) => {
        try {
            const response = await fetch(`https://playground.4geeks.com/todo/todos/${todoId}`, {
                method: "DELETE"
            });

            if (response.ok) {
                console.log("Tarea eliminada exitosamente");
                loadTodos(); // Recargar la lista de tareas
            } else {
                console.error("Error al eliminar tarea:", response.status);
                alert("Error al eliminar la tarea");
            }
        } catch (error) {
            console.error("Error al eliminar tarea:", error);
            alert("Error al eliminar la tarea");
        }
    };

    // Limpiar todas las tareas
    const clearAllTodos = async () => {
        if (todos.length === 0) {
            alert("No hay tareas para eliminar");
            return;
        }

        if (!confirm("¿Estás seguro de que quieres eliminar todas las tareas?")) {
            return;
        }

        try {
            // Eliminar todas las tareas una por una
            for (const todo of todos) {
                await fetch(`https://playground.4geeks.com/todo/todos/${todo.id}`, {
                    method: "DELETE"
                });
            }
            console.log("Todas las tareas eliminadas exitosamente");
            loadTodos(); // Recargar la lista vacía
        } catch (error) {
            console.error("Error al eliminar todas las tareas:", error);
            alert("Error al eliminar todas las tareas");
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };

    return (
        <div className="todo-container">
            <h1 className="todo-title">todos</h1>
            <div className="todo-card">
                <input
                    type="text"
                    className="todo-input"
                    placeholder="¿Qué necesitas hacer?"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={loading}
                />
                <div className="todo-list">
                    {loading ? (
                        <div className="no-tasks">Cargando tareas...</div>
                    ) : todos.length === 0 ? (
                        <div className="no-tasks">No hay tareas, añadir tareas</div>
                    ) : (
                        todos.map((todo) => (
                            <div key={todo.id} className="todo-item">
                                <span className="todo-text">{todo.label}</span>
                                <button
                                    className="delete-btn"
                                    onClick={() => deleteTodo(todo.id)}
                                    disabled={loading}
                                >
                                    ✕
                                </button>
                            </div>
                        ))
                    )}
                </div>
                <div className="todo-footer">
                    <div className="todo-count">
                        {todos.length} item{todos.length !== 1 ? 's' : ''} pendientes
                    </div>
                    {todos.length > 0 && (
                        <button 
                            className="clear-all-btn"
                            onClick={clearAllTodos}
                            disabled={loading}
                        >
                            Limpiar todas las tareas
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TodoList;