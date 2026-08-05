const express = require('express');
const cors = require('cors');

const routers = require('./routes/routes');

require("dotenv").config({
  path: ".env"
});

const PORT = process.env.PORT;

const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/user', routes);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`User-Service is running on http://0.0.0.0:${PORT}`);
});