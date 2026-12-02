const express = require('express');
const { MongoClient } = require('mongodb');
const path = require('path');

const app = express();
const port = Number(process.env.HOSTABLE_PORT_1) || 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// TODO: connect to MongoDB with process.env.MONGODB_URI and use client.db()

// TODO: POST /items stores the item sent by the form
// TODO: GET /items returns every item
// TODO: GET /items/low-stock
// TODO: DELETE /items/:itemId removes one item

app.listen(port, () => {
  console.log('Server listening on port ' + port);
});
