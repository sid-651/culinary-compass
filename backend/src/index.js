const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({origin: 'http://localhost:3000'}));
app.use(express.json());

app.use('/api/recipes', require('./routes/recipes'));

//health check
app.get('/api/health', (req, res) => {res.json({status: 'ok'})});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));