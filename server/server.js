const express = require("express");
const cors = require("cors");
const products = require("./data");

const app = express();
app.use(cors());

app.get("/products", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const paginatedData = products.slice(startIndex, endIndex);

  res.json({
    total: products.length,
    page,
    totalPages: Math.ceil(products.length / limit),
    data: paginatedData,
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));