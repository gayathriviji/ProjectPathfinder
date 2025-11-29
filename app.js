const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public')); // maybe something like this

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
