const express = require('express');
const app = express();
app.use(express.static('public'));
app.get('/health', (req,res) => res.json({status:'ok'}));
app.listen(3000, '0.0.0.0', () => console.log('App running on 0.0.0.0:3000'));
