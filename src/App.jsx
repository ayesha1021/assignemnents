
import { useState } from 'react';
import Greeting from './components/Greeting';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  // TO-DO List
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React" },
    { id: 2, text: "Learn Next.js" },
    { id: 3, text: "Learn Node.js" }
  ]);

  const [text, setText] = useState('');

  // Add Todo Function
  function AddTodo() {
    if (text.trim() === '') {
      return;
    }

    const newItem = {
      id: Date.now(),
      text: text
    };

    setTodos([...todos, newItem]);
    setText('');
  }

  // Delete Todo Function
  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  // Array of Travel Packages
  const packages = [
    { title: "Paris Holiday", region: "Europe", price: 8000 },
    { title: "Dubai Tour", region: "Asia", price: 2500 },
    { title: "London Trip", region: "Europe", price: 12000 },
    { title: "Thailand Holiday", region: "Asia", price: 2800 },
    { title: "Italy Tour", region: "Europe", price: 9500 },
    { title: "Malaysia Trip", region: "Asia", price: 2000 }
  ];

  // Only Europe Trips
  const europeTrips = packages.filter(
    (trip) => trip.region === "Europe"
  );

  console.log("Europe Trips:", europeTrips);

  // Trips under AED 3000
  const affordableTrips = packages.filter(
    (trip) => trip.price < 3000
  );

  console.log("Affordable Trips:", affordableTrips);

  // Sort Cheapest First
  const cheapestTrips = [...packages].sort(
    (a, b) => a.price - b.price
  );

  console.log("Cheapest Trips:", cheapestTrips);

  // Only Package Titles
  const titles = packages.map((trip) => trip.title);

  console.log("Package Titles:", titles);

  return (
    <div className="App">

      <Greeting name="Ayesha" />
      <Greeting name="Salman" />
      <Greeting name="Aqsa" />

      <hr />

      {/* Counter */}

      <h1 style={{ color: count >= 10 ? 'red' : 'black' }}>
        {count}
      </h1>

      <button onClick={() => setCount(count + 1)}>
        Increment +
      </button>

      <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>
        Decrement -
      </button>

      <hr />

      {/* Show / Hide */}

      {showDetails && (
        <p>Details go here.</p>
      )}

      <button
        className="toggle-button"
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "HideDetails" : "ShowDetails"}
      </button>

      <hr />

      {/* Six Packages */}

      <div>
        {packages.map((trip, id) => (
          <div key={id}>
            <h2>{trip.title}</h2>
            <p>Region: {trip.region}</p>
            <p>Price: AED {trip.price}</p>
          </div>
        ))}
      </div>

      <hr />

      {/* TO-DO List */}

      <h1>My To-Do List</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>You typed: {text}</p>

      <button onClick={AddTodo}>
        Add
      </button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}

            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;
