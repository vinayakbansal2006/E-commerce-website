import React from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}
