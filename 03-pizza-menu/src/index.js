import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];


function App() {
  return (
    <main className="container">
      <Header />
      <Menu />
      <Footer />
    </main>
  );
}

function Header() {
  // const style = {color:"red", fontSize: "50px", textTransformation: "uppercase"}
  const style = {};
  return (
    <header className="header">
      <h1 style={style}>Fast React Pizza Co.</h1>
      
    </header>
  );
}

function Menu() {
  const pizzas = pizzaData;
  //   const pizzas = [];
  const numpizzas = pizzas.length;
  return (
    <main className="menu">
      <h2>Our menu</h2>
      
      {numpizzas > 0 ? (
       <>
       <p>
        Authentic Italian cuisine. 6 creative dishes to choose from. All from
        our stone oven, all organic, all delicious.
      </p>

       <ul className="pizzas">
          {pizzas.map((pizza) => (
            <Pizza pizzaObj={pizza} key={pizza.name} />
          ))}
        </ul>
        </>
      ) : (
        <p>We're still working on our menu, Please come back later :) </p>
      )}

      {/* <Pizza name="pizza spinaci" ingredients="Tomato, mozarella, spinach, and ricotta cheese"
      photoName="pizzas/spinaci.jpg" price={10}/>
      <Pizza name="pizza Funghi" ingredients="Tomato, mozarella, mushrooms, and onion"
      photoName="pizzas/funghi.jpg" price={12}/>
      <Pizza name="pizza spinaci" ingredients="Tomato, mozarella, spinach, and ricotta cheese"
      photoName="pizzas/spinaci.jpg" price={10}/> */}
    </main>
  );
}

function Pizza({ pizzaObj }) {
//   if (pizzaObj.soldOut) return null;
  return (
    <li className={`pizza ${pizzaObj.soldOut ? 'sold-out' : ''}`}>
      <img src={pizzaObj.photoName} alt={pizzaObj.name} />
      <div>
        <h3>{pizzaObj.name}</h3>
        <p>{pizzaObj.ingredients}</p>
        <span>{pizzaObj.soldOut ? 'SOLD OUT' : pizzaObj.price}</span>
      </div>
    </li>
  );
}

function Footer() {
  const hour = new Date().getHours();
  console.log(hour);
  const openhour = 12;
  const closehour = 22;
  const isOpen = hour >= openhour && hour <= closehour;
  console.log(isOpen);
  // if (hour >= openhour && hour <= closehour) alert("we're currently open!"); else
  //     alert("sorry we're closed")

  //   if (!isOpen) {
  //     return (
  //       <p>
  //         We're open between {openhour}:00 and {closehour}:00.
  //       </p>
  //     );
  //   }

  return (
    <main className="footer">
      <footer>
        {isOpen ? (
          <Order closehour={closehour} openhour={openhour} />
        ) : (
          <p>
            We're open between {openhour}:00 and {closehour}:00.
          </p>
        )}
      </footer>
    </main>
  );
  // return React.createElement('footer', null, "We're currently open!")
}

function Order({ closehour, openhour }) {
  return (
    <div className="order">
      <p>
        We're Open from {openhour}:00 to {closehour}:00. visit us or order
        Online.
      </p>
      <button className="btn">Order</button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
