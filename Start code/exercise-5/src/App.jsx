import {All_Products} from "./data.js";
import Card from "./Card.jsx"; 
import index from "./index.css";

function App() {
  return <>{/* Your code  here */
    <>
      <header>
        <h1>Welcome to Angkor Supermarket !</h1>
      </header>
      <main>
        <div className="products">
          {All_Products.map((product) => (
            <Card key={product.id} img={product.img} name={product.name} price={product.price} />
          ))}
        </div>
      </main>
  
    </>
  }</>;
}

export default App;
