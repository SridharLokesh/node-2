import express from 'express';
import { getProducts, getProductById, updateProduct, deleteProduct, createProduct } from '../Controller/ProductController.js';
const router= express.Router();


router.get("/getproduct",getProducts);// get all products

router.get("/getproduct/:id",getProductById);// get product by id

router.post("/createproduct",createProduct);// create product

router.put("/updateproduct/:id",updateProduct);// update product

router.delete("/deleteproduct/:id",deleteProduct);// delete product



export default router;