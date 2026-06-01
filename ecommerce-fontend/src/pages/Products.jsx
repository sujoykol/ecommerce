import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import api from "../api/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);

  const itemsPerPage = 6;

  useEffect(() => {
  api.get("/products/active")
    .then(res => setProducts(res.data.products))
    .catch(err => console.log(err));
}, []);
 const totalPages = Math.ceil(products.length / itemsPerPage);

  const startIndex = (page - 1) * itemsPerPage;
  const selectedProducts = products.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
   <div className="container mt-4">
    <div className="row">
         {selectedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
</div>

<div className="d-flex justify-content-center mt-4">

        {/* PREV BUTTON */}
        <button
          className="btn btn-outline-secondary me-2"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

     
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`btn mx-1 ${
              page === i + 1 ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        {/* NEXT BUTTON */}
        <button
          className="btn btn-outline-secondary ms-2"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>
      </div>

  );
}

export default Products;

