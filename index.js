const express  = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

const products = [
    { id: 1, name: 'Laptop', price: 25000 },
    { id: 2, name: 'Mouse', price: 500 },
];

app.get('/',(req, res)=>{
    res.send('Hello World! Express Web server is running...')
});

app.get('/about', (req, res) => {
    res.send('เกี่ยวกับเรา');
});

app.get('/api/users/:id', (req, res) => {
 const userId = req.params.id;

 res.json({id:userId});
});

app.get('/api/products', (req,res) => {
res.status(200).json(products);
});

app.get('/api/products/:id',(req,res) => {
const product = products.find(p => p.id === parseInt(req.params.id));
if(!product) return res.status(404).json({message: 'Product not found'});

res.status(200).json(product);
});

app.post('/api/products', (req, res) => {
    const { name, price } = req.body;
    if (!name || !price) {
        return res.status(400).json({ message: 'Name and Price are required' })
    }
    const newProducts = {
        id: products.length + 1,
        name: name,
        price: price
    };
    products.push(newProducts);
    res.status(201).json({ message: 'Product Created', data: newProducts});
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

