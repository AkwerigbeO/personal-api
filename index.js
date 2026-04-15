const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ message: 'API is running' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ message: 'healthy' });
});

app.get('/me', (req, res) => {
  res.status(200).json({
    name: 'Akwerigbe O. Okeoghene',
    email: 'akwerigbeoke@gmail.com',
    github: 'https://github.com/AkwerigbeO'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
