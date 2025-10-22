import React from "react";

export default function ProductCard({ product }) {
  return (
    <div style={styles.card}>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "20px",
    margin: "10px",
    textAlign: "center",
    width: "200px",
  },
};
