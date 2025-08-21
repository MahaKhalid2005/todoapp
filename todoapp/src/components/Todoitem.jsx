import "./Todoitem.css"

export default function Todoitem({ item, setTodos }) {
  function handleDelete() {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== item.id));
  }

  return (
    <div className="todo-item">
      <span className="hello">{item.text}</span> 
      <button className="cool"onClick={handleDelete}>X</button>
    </div>
  );
}
