const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// middleware
function validateHeaders(req, res, next) {
  const userId = req.header('User-id');
  const scope = req.header('Scope');

  if (userId !== 'ifabula' || scope !== 'user') {
    return res.status(401).json({
      responseCode: 401,
      responseMessage: 'UNAUTHORIZED',
    });
  }

  next();
}

// GET 
app.get('/api/info', validateHeaders, (req, res) => {
  res.json({
    responseCode: 200,
    responseMessage: 'SUCCESS',
    data: {
      message: 'Ini contoh response GET dari API ifabula',
    },
  });
});

// POST
app.post('/api/hello', validateHeaders, (req, res) => {
  const { name } = req.body; 

  res.json({
    responseCode: 200,
    responseMessage: 'SUCCESS',
    data: {
      name,
      greeting: `Halo ${name}, ini response dari API POST.`
    },
  });
});

app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
