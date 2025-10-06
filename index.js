import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import ProductRouter from './Router/ProductRouter.js';

const app = express();// initialize express app

dotenv.config();// Load environment variables from .env file

app.use(cors({
  origin: '*',
  methods: ['GET','POST','DELETE','UPDATE','PUT','PATCH'],
  credentials: true
}));// enable CORS 


app.use(express.json());// parse JSON request body for create and update

app.get('/', (req, res) => {
  res.status(200).send("Hello, Lokesh");
})// define a route

app.use("/api/products", ProductRouter);// use product router

const port= process.env.PORT || 5000;// set port
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});// start server