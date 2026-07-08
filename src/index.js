const express = require('express');
const path = require('node:path');

const app = express();

// ROUTES
const indexRouter = require('./routes/indexRouter')

const PORT = process.env.PORT || 3000;
const hostname = "localhost";
const assetsPath = path.join(__dirname, "public");

app.use(express.static(assetsPath));
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

// ROUTES
app.use("/", indexRouter)


app.listen(PORT, hostname, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server is listening for requests on port ${PORT}`)
})

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});

