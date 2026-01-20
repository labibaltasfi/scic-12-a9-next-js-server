var express = require('express')
var cors = require('cors')
require('dotenv').config()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
var app = express()
const port = process.env.PORT || 5000;
console.log(process.env)

// middleware
app.use(cors())
app.use(express.json())
module.exports = app;


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@labibaltasfi.wgwi0xd.mongodb.net/?appName=LabibAlTasfi`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

app.get('/', (req, res) => {
    res.send('Smart server is running')
})

async function run() {
    try {

        await client.connect();

        const db = client.db('scic-a9');
        const productsCollection = db.collection('products');


        // GET all products
        app.get("/products", async (req, res) => {
            try {
                const products = await productsCollection.find({}).toArray();
                res.json(products);
            } catch (err) {
                console.error(err);
                res.status(500).json({ message: "Failed to fetch products" });
            }
        });
        const { ObjectId } = require("mongodb");

        app.get("/products/:id", async (req, res) => {
            const product = await productsCollection.findOne({ _id: req.params.id });
            if (!product) return res.status(404).json({ message: "Product not found" });
            res.json(product);
        });

        app.post("/products", async (req, res) => {
            try {
                const newProduct = req.body;


                if (!newProduct.title || !newProduct.category) {
                    return res.status(400).json({ message: "Missing required fields" });
                }

                const result = await productsCollection.insertOne(newProduct);
                res.status(201).json({ insertedId: result.insertedId });
            } catch (err) {
                console.error(err);
                res.status(500).json({ message: "Failed to add product" });
            }
        });








        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {


    }
}
run().catch(console.dir);

app.listen(port, () => {
    console.log(`Smart server is running on port: ${port}`)
})

