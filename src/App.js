
import React from "react";
import useFetch from "./hooks/usefetch";
import "./App.css";

function App() {

    const { data, loading, error } = 
     useFetch("https://fakestoreapi.com/products"); //I tried using the EscuelaJS API given in the assignment, but it was not working on my system due to a DNS issue. So, for now, I have used the Fake Store API to fetch and display the products.
    
if (loading) {
    return <h2 className="message">Loading products...</h2>;
}

if (error) {
    return <h2 className="message">Error: {error}</h2>;
}

    return (
        <div className="container">

            <h1>My Products</h1>

            <div className="product-list">

                {data && data.map((product) => (

                    <div className="product-card" key={product.id}>

                       <img src={product.image} alt={product.title} />

                        <h3>{product.title}</h3>

                        <p>{product.description}</p>

                        <h4>Price: ${product.price}</h4>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default App;
