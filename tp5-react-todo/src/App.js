import { useState, useEffect } from 'react';
import './App.css';
import TodoItem from './TodoItem';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const add = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, done: false }]);
      setInput('');
    }
  };

  const toggle = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const remove = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const remaining = todos.filter(t => !t.done).length;

  return (
    <div className="container">
      <div className="card">
        
        <h1>Mes Tâches</h1>
        <p className="subtitle">Organisez votre journée</p>
        
        <div className="input-group">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && add()}
            placeholder="Ajouter une tâche..."
            className="input"
          />
          <button onClick={add} className="btn-add">Ajouter</button>
        </div>

        <div className="counter">
          <strong>{remaining}</strong> tâche{remaining !== 1 ? 's' : ''} restante{remaining !== 1 ? 's' : ''}
        </div>

        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            id={todo.id}
            text={todo.text}
            done={todo.done}
            onToggle={toggle}
            onDelete={remove}
          />))}
        {todos.length === 0 && (
          <p className="empty">Aucune tâche pour le moment</p>
        )}
      </div>
    </div>
  );
}

export default App;