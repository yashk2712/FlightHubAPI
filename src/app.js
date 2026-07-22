const express = require('express');
const app = express();
const flightRoutes = require("./routes/flightRoutes");

app.use(express.json());
app.use((req,res,next) => {
    console.log(req.method, req.url);
    next();
});

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>FlightHub API</title>
      <meta charset="UTF-8">
      <style>
        body {
          font-family: -apple-system, Segoe UI, Roboto, sans-serif;
          max-width: 640px;
          margin: 60px auto;
          padding: 0 20px;
          line-height: 1.6;
          color: #222;
        }
        h1 { margin-bottom: 4px; }
        .subtitle { color: #666; margin-top: 0; }
        code {
          background: #f4f4f4;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 0.9em;
        }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        td { padding: 8px 0; border-bottom: 1px solid #eee; }
        .method { font-weight: 600; color: #0070f3; }
        a { color: #0070f3; text-decoration: none; }
        footer { margin-top: 40px; font-size: 0.85em; color: #999; }
      </style>
    </head>
    <body>
      <h1>🛫 FlightHub API</h1>
      <p class="subtitle">A RESTful backend for managing flights, bookings, and airline data.</p>

      <table>
        <tr><td><span class="method">GET</span> <code>/api/flights</code></td><td>Get all flights</td></tr>
        <tr><td><span class="method">GET</span> <code>/api/flights/:id</code></td><td>Get a single flight</td></tr>
        <tr><td><span class="method">POST</span> <code>/api/flights</code></td><td>Create a new flight</td></tr>
        <tr><td><span class="method">PATCH</span> <code>/api/flights/:id</code></td><td>Update a flight</td></tr>
        <tr><td><span class="method">DELETE</span> <code>/api/flights/:id</code></td><td>Delete a flight</td></tr>
      </table>

      <footer>
        Built with Node.js, Express &amp; MongoDB &middot;
        <a href="https://github.com/yashk2712/FlightHubAPI" target="_blank">View source & docs on GitHub</a>
      </footer>
    </body>
    </html>
  `);
});

app.use("/api", flightRoutes);


module.exports = app;