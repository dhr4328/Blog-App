import express from 'express';
import connectDB from './db.js';
// import user from './Models/User.js';
const app = express()
const port = 5000

connectDB();
app.use(express.json());



app.listen(port, () => {
  console.log(`Example app listening on port : http://localhost:${port}`)
})