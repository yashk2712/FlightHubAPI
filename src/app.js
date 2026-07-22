const express = require('express');
const app = express();
const flightRoutes = require("./routes/flightRoutes");

app.use(express.json());
app.use((req,res,next) => {
    console.log(req.method, req.url);
    next();
});

app.get('/', (req, res) => {
  res.json({
    message: "Welcome to the FlightHub API 🛫",
    description: "A RESTful backend for managing flights, bookings, and airline data.",
    endpoints: {
      "GET /api/flights": "Get all flights",
      "GET /api/flights/:id": "Get a single flight by ID",
      "POST /api/flights": "Create a new flight",
      "PATCH /api/flights/:id": "Update a flight",
      "DELETE /api/flights/:id": "Delete a flight"
    },
    docs: "See README on GitHub for full documentation and Postman collection"
  });
});

app.use("/api", flightRoutes);


module.exports = app;