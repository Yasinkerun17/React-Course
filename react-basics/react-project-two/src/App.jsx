import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import UserCard from "./components/userCard";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <UserCard name='yasin' desc = 'desc of '/>
      <UserCard name='samir' desc = 'desc of '/>
      <UserCard name='fajal' desc = 'desc of '/>
    </div>
  );
}

export default App;
