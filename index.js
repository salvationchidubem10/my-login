// const express = require('express');
// const path = require('path');

// const app = express();

// // Middleware
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static('public'));

// // Serve login page
// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public/index.html'));
// });

// // Password check middleware
// function passwordCheck(req, res, next) {
//   const { userPassword } = req.body;

//   console.log('Entered password:', userPassword); // debug

//   if (userPassword === 'IloveJesus') {
//     next();
//   } else {
//     res.redirect('/');
//   }
// }

// // Login route
// app.post('/login', passwordCheck, (req, res) => {
//   res.sendFile(path.join(__dirname, 'public/home.html'));
// });

// // Start server
// app.listen(3000, () => {
//   console.log('Server running on http://localhost:3000');
// });


const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// GLOBAL LOGGER
// app.use((req, res, next) => {
//   console.log('REQUEST:', req.method, req.url);
//   next();
// });

app.get('/', (req, res) => {
  //console.log('GET / hit');
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.post('/login', (req, res) => {
//   console.log('POST /login hit');
//   console.log('BODY:', req.body);

  //   console.log('FORM SUBMITTED');
  // console.log(req.body);

  const {username, userPassword} = req.body;

  //const password = process.env.PASSWORD;

  if (username === 'admin' && userPassword === 'Jesus') {
    res.sendFile(path.join(__dirname, 'public/home.html'));
  } else {
    res.send('Wrong password');
  }

  if (username === 'admin') {
    res.sendFile(path.join(__dirname, 'public/home.html'));
  } else {
    res.send('Wrong username');
  }
});

const port = process.env.PORT;

app.listen(port, () => {
  console.log('Server running on http://localhost:5000');
});