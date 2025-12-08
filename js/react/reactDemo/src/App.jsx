import ProductTable from "./components/ProductTable";
import './App.css';
import PackingList from "./components/Spl";
const products = [
  { name: "Laptop", price: "$999", category: "Electronics" },
  { name: "Smartphone", price: "$699", category: "Electronics" },
  { name: "Tablet", price: "$499", category: "Electronics" },
  { name: "strawberry", price: "$2", category: "Fruits" },
  { name: "banana", price: "$1", category: "Fruits" },
  { name: "apple", price: "$3", category: "Fruits" },
];
function App() {
  let Spl = false;
  if(Spl){
   < PackingList />

  }
  return (
    <div className="App">
      <h1>Product List</h1>
      <ProductTable products={products} />
      <PackingList></PackingList>
    </div>
  );
}

export default App;
