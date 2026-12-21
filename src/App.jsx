import {useState} from 'react';
import Greeting from './components/Greeting';
import './App.css';
function App(){
         const [count, setCount] = useState(0);
         const [showDetails, setShowDetails] = useState(false);
         
         //array of travel pacakges
         const packages = [

          { title: "Paris Holiday", region: "Europe", price: 8000 },
          { title: "Dubai Tour", region: "Asia", price: 2500 },
          { title: "London Trip", region: "Europe", price: 12000 },
          { title: "Thailand Holiday", region: "Asia", price: 2800 },
          { title: "Italy Tour", region: "Europe", price: 9500 },
          { title: "Malaysia Trip", region: "Asia", price: 2000 }
           ];

           // Only Europe trips
  const europeTrips =packages.filter((trip)=> trip.region ==="Europe"
);
console.log("Europe Trips:", europeTrips);

// Trips under AED3000
const affordableTrips = packages.filter((trip) => trip.price < 3000);
console.log("Affordable Trips:", affordableTrips);


//Sort Cheapest first
const cheapestTrips = [...packages].sort((a, b) => a.price - b.price);
console.log("Cheapest Trips:", cheapestTrips);

//Only Packages titles
const titles = packages.map((trip) => trip.title);
console.log("Package Titles:", titles);

  return(
    <div className="App">
      <Greeting name="Ayesha"/>
      <Greeting name="Salman"/>
      <Greeting name="Aqsa"/>
       <hr/>

       {/* counter */}
      
        <h1 style={{color:count >= 10 ? 'red' :'black'}}>
          {count}
        </h1>
        <button onClick={()=>setCount(count + 1)}>Increment +</button>
        <button onClick={()=>setCount(count > 0 ? count -1 :0)}
        >Decrement -</button>
        <hr/>

        {/* show/hide */}

        {showDetails && <p>
          Details go here.
        </p>}
        
        <button className="toggle-button" onClick={()=>setShowDetails(!showDetails)}>
          {showDetails ? "HideDetails" : "ShowDetails"}
        </button>
        <hr/>

        {/* Six Pakages */}
         <div>

        {packages.map((trip, id) => (
          <div  key={id}>

            <h2>{trip.title}</h2>

            <p>Region: {trip.region}</p>

            <p>Price: AED {trip.price}</p>

          </div>
        ))}

      </div>

        

        
    </div>
  );
  

};
export default App;