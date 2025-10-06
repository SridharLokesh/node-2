// Sample product data
const products= [
    { id: 1, name: 'Product 1', price: 100 },
    { id: 2, name: 'Product 2', price: 200 },
    { id: 3, name: 'Product 3', price: 300 },
    { id: 4, name: 'Product 4', price: 400 },
    { id: 5, name: 'Product 5', price: 500 },
    { id: 6, name: 'Product 6', price: 600 },

]; 
//get all products
export const getProducts= (req, res) => {
    res.status(200).json({Message:"products retired successfully" ,data:products});
}
//get product by id
export const getProductById= (req, res)=>{
  const productid = req.params.id;
  const product= products.find((p) => p.id === parseInt(productid));
  if(product){
    res.status(200).json({Message:"product retired successfully" ,data:product});
  } else {
    res.status(404).json({Message:"product not found"});
  }
}
// create product(post)
export const createProduct= (req, res) => {
    const { name, price } = req.body;
    const newProduct = {
        id: products.length + 1,
        name:name,
        price:price
    };
    products.push(newProduct);
    res.status(201).json({Message:"product created successfully" ,data:newProduct});
}

// update product(put)
export const updateProduct= (req, res) => {
    const productid = req.params.id;
    const { name, price } = req.body;
    const index = products.findIndex((p) => p.id === parseInt(productid));
    if(index === -1){
    return res.status(404).json({Message:"product not found"});
    };
    products[index].name = name;
    products[index].price = price;
    res.status(200).json({Message:"product updated successfully" ,data:products[index]});
}

// delete product
export const deleteProduct= (req, res) => {
    const productid = req.params.id;  
    const index = products.findIndex((p) => p.id === parseInt(productid));
    if(index === -1){
    return res.status(404).json({Message:"product not found"});
    }
    products.splice(index, 1);
    res.status(200).json({Message:"product deleted successfully" });
} 
