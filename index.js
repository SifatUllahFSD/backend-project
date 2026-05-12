require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');



app.use(express.json());
app.use(cors());




app.get('/', (req, res) => {
    res.send('Hello, World!');
});




app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});