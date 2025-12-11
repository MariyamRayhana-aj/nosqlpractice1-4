const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());

app.use('/', userRoutes);

mongoose.connect('mongodb://localhost:27017/userDB')
.then(() => {
    console.log("MongoDB Connected");

    app.listen(3000, () => {
        console.log('Server running on port 3000');
    });
})
.catch((err) => {
    console.log(err);
});
