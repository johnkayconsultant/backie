import express, { Express } from 'express';
// import { user } from './Controller/userController';
import { product } from './Controller/productController';


const app: Express = express();
const PORT = process.env.PORT || 5000;

// Built-in body parsing middleware
app.use(express.json());

// app.get('/', user)
app.get("/", product)


app.listen(PORT, () => {
  console.log(`[server]: Server is running at http://localhost:${PORT}`);
});
