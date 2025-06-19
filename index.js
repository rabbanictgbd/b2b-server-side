const express = require ('express')
const app = express()
const port = 3000
require('dotenv').config();

app.get('/', (req, res) => {
  res.send('Hello World! This is the server, raised on local && || vercel')
})

// app.post('add-product')

const { MongoClient } = require("mongodb");

// Replace the uri string with your connection string
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@akrmdb.kpdvynd.mongodb.net/?retryWrites=true&w=majority&appName=AKRMDB`;

const client = new MongoClient(uri);

async function run() {
  try {
    const database = client.db('gardeningDB');
    const products = database.collection('tips');
    // const ddata=database.products

    app.get('/products', async (req, res) => {
      const cursor =  products.find();
      const result = await cursor.toArray();
      res.send(result);
    })

     app.post('/tips', async (req, res) => {
      const tip = req.body;
      const result = await tipsCollection.insertOne(tip);
      console.log(result)
      res.send(result);
      console.log(result)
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
