import Header from "./components/Header";
import Button from "./components/Button";
import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div className="container">
      <Header title="My React App" />
      <Button name="Click Me" click={() => alert("Hello!")} />
      <Card />
    </div>
  );
}

export default App;