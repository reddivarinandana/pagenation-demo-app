import { useEffect, useState } from "react";
import axios from "axios";
import ProductList from "./components/ProductList";
import Pagination from "./components/Pagenation";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = async () => {
    const res = await axios.get(
      `http://localhost:5000/products?page=${page}&limit=5`
    );
    setProducts(res.data.data);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchProducts();
  }, [page]);

  return (
    <div className="container">
      <h2>Full Stack Pagination</h2>

      <ProductList items={products} />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        setPage={setPage}
      />
    </div>
  );
}

export default App;