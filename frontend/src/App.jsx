import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  useEffect(() => {
    axios.get('http://localhost:7000/tasks')
      .then(res => setTasks(res.data))
  }, [])

  const refresh = () => {
    axios.get('http://localhost:7000/tasks').then(res => setTasks(res.data))
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    axios.post('http://localhost:7000/tasks', { title: input, status: 'pending' })
      .then(() => { setInput(''); refresh() })
  }

  const handleStatus = (id, status) => {
    axios.put(`http://localhost:7000/tasks/${id}`, { status }).then(refresh)
  }

  const handleDelete = (id) => {
    axios.delete(`http://localhost:7000/tasks/${id}`).then(refresh)
  }

  return (
    <div className="app">
      <h1>Tasks</h1>
      <form onSubmit={handleAdd}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="new task"
        />
        <button type="submit">add</button>
      </form>
      <ul>
        {tasks.map(t => (
          <li key={t.id}>
            <span>{t.title}</span>
            <select value={t.status} onChange={e => handleStatus(t.id, e.target.value)}>
              <option value="pending">pending</option>
              <option value="completed">completed</option>
            </select>
            <button onClick={() => handleDelete(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
