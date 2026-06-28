import express from "express";
import { listProducts } from './src/controllers/product.js'

const app = express()
const PORT = 3000

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");

  res.header("Access-Control-Allow-Methods", "GET, PUT, POST, DELETE");

  res.header(
    "Access-Control-Allow-Headers",
    "X-PINGOTHER, Content-Type, Authorization",
  );

  next();
});

app.use(express.json())
app.get('/products', listProducts)

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});