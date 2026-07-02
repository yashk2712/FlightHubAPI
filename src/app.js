const express = require('express');
const app = express();
const flightRoutes = require("./routes/flightRoutes");

app.use(express.json());
app.use((req,res,next) => {
    console.log(req.method, req.url);
    next();
});

app.get("/", (req,res) => {
    res.send("Welcome to Airline API")
})

app.use("/api", flightRoutes);


module.exports = app;