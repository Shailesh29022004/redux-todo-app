import { useState } from "react";
import {useSelector,useDispatch} from "react-redux"


import { addTodo,deleteTodo,toggleTodo } from "./todoSlice";
import "./Todo.css"


function Todo(){

    const [input,setInput] = useState("");
    const todos=useSelector((state)=>state.todo.todos);
    const dispatch=useDispatch();

    const handleAdd=()=>{
       if (input.trim() === "") return;

        dispatch(addTodo({
            id: Date.now(),
            text: input,
            completed: false
        }));

        setInput("");
    }

    return(<div className="todocontainer">

        <div className="todocard">
            <h1>My Todo App</h1>
            <div className="todoinput">

                 <input
                        type="text"
                        placeholder="Enter your task..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />

                    <button onClick={handleAdd}>
                        Add
                    </button>

                
            </div>
            <div className="todolist">

                {todos.map((todo)=>(
                    <div className="todoitem" key={todo.id}>
                <span
                 className={todo.completed ? "completed" : ""}
                onClick={() => dispatch(toggleTodo(todo.id))}>
                     {todo.text}

                </span>

                <button className="delete-btn" onClick={() => dispatch(deleteTodo(todo.id))}>
                                Delete
                </button>
                </div>))}
            </div>
            
            <p>Total Tasks: {todos.length}</p>
        </div>

    </div>)
}export default Todo;