const express = require('express');
const app = express();
app.use(express.json());

app.use('/auth', require('./routes/auth'));
app.use('/stores', require('./routes/store'));
app.use('/ratings', require('./routes/ratings'));

app.listen(5000, () => console.log("Server running on 5000"));