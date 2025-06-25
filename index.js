const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())
const port = 3000
require('dotenv').config();

app.get('/', (req, res) => {
  res.send('Hello World! This is the server, raised on local && || vercel')
})

// app.post('add-product')

const { MongoClient, ObjectId } = require("mongodb");

// Replace the uri string with your connection string
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@akrmdb.kpdvynd.mongodb.net/?retryWrites=true&w=majority&appName=AKRMDB`;

const client = new MongoClient(uri);

async function run() {
  try {
    const database = client.db('b2b');
    const products = database.collection('products');
    const carts = database.collection('carts');
    // const ddata=database.products

    app.get('/products', async (req, res) => {
      const cursor = products.find();
      const result = await cursor.toArray();
      res.send(result);
    })
    app.get('/categories', async (req, res) => {
      const cursor = products.find();
      const result = await cursor.toArray();
      res.send(result);
    })
    app.get('/carts', async (req, res) => {
      const cursor = carts.find();
      const result = await cursor.toArray();
      res.send(result);
    })

    app.get('/products/:id', async (req, res) => {
      const id = req.params.id
      const query = { _id: new ObjectId(id) };
      const result = await products.findOne(query);
      res.send(result);
      console.log("product id", result)
    })
    app.get('/my-products/:email', async (req, res) => {
      const email = req.params.email
      const query = { email: email };
      const result = await products.find(query).toArray();
      res.send(result);
      console.log("product id", result)
    })
    app.get('/categories/:id', async (req, res) => {
      const id = req.params.id
      const query = { category: id };
      const result = await products.find(query).toArray();
      res.send(result);
      console.log("product id", result)
    })

    app.get('/carts/:email', async (req, res) => {
      const email = req.params.email
      const query = { userEmail: email };
      const result = await carts.find(query).toArray();
      res.send(result);
      console.log("filtered by email ", result)
    })

    app.post('/products', async (req, res) => {
      const product = req.body;
      const result = await products.insertOne(product);
      console.log(result)
      res.send(result);
      console.log(result)
      console.log(product)
    })
    // app.post('/carts', async (req, res) => {
    //   const cart = req.body;
    //   const result = await carts.insertOne(cart);
    //   console.log(result)
    //   res.send(result);
    //   console.log(result)
    //   console.log(cart)
    // })

  app.patch('/products/quantity/:id', async (req, res) => {
  const id = req.params.id;
  let { decBy } = req.body;

  decBy = Number(decBy); // Ensure it's a number
  console.log("dec",decBy)

  if (isNaN(decBy)) {
    return res.status(400).send({ error: 'decBy must be a number' });
  }

  const result = await products.updateOne(
    { _id: new ObjectId(id) },
    { $inc: { quantity: -decBy } }
  );

  res.send(result);
  console.log('Quantity decremented:', result);
});


    app.post('/carts', async (req, res) => {
      try {
        const cart = req.body;
        if (!cart || !cart.userEmail || !cart.productId) {
          return res.status(400).send({ success: false, message: "Invalid cart data" });
        }

        const result = await carts.insertOne(cart);
        console.log("Cart inserted:", result);

        res.send({ success: true, insertedId: result.insertedId });
      } catch (error) {
        console.error("Cart insert error:", error);
        res.status(500).send({ success: false, message: "Internal server error" });
      }
    });


    app.put('/products/:id', async (req, res) => {
      const id = req.params.id;
      const updateData = req.body;
      const result = await products.updateOne(
        { _id: new ObjectId(id) },
        { $set: updateData }
      )
      res.send(result)
    })

    app.delete('/products/:id', async (req, res) => {
      const id = req.params.id;
      const result = await products.deleteOne({ _id: new ObjectId(id) });
      res.send(result); // { deletedCount: 1 }
      console.log("product delete", result)
    });

    app.delete('/carts/:id', async (req, res) => {
      const id = req.params.id;
      const result = await carts.deleteOne({ _id: new ObjectId(id) })
      res.send(result)
      console.log("cart delete", result)
    })

    // Queries for a movie that has a title value of 'Back to the Future'
    // const query = { title: 'Back to the Future' };
    // const movie = await movies.findOne(query);

    console.log('mongodb connected');
  } finally {
    // await client.close();
    // console.log("not connected")
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
