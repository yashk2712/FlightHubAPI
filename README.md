# ✈️ FlightHub API

FlightHub API is a RESTful backend application built using Node.js, Express.js, MongoDB, and Mongoose for managing flight records. The primary goal of this project was to strengthen core backend engineering fundamentals by building a well-structured API from scratch rather than simply implementing CRUD operations.

The project follows the MVC architecture and emphasizes clean separation of responsibilities using reusable middleware for request validation, pagination, and sorting. It demonstrates how a maintainable backend application can be designed while following RESTful principles and keeping controllers focused on business logic.

🔗 **Live API:** [https://flighthubapi.onrender.com](https://flighthubapi.onrender.com)
> Note: hosted on Render's free tier — the first request after inactivity may take 30-50 seconds to wake up.

## 🚀 Features

- CRUD operations along with specifications,
- Filter flights by fields such as source, destination, and airline
- Paginate results with page and limit
- Sort results by price, departure time, or arrival time
- Advanced Validation such as price must be greater than 0, source and destination cannot be the same,
- Pagination values must be valid integers
- Sorting is allowed only for supported fields

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- REST API
- Postman (for testing)

## 🧱 Project Architecture

This project follows a simple MVC-inspired structure:

- Models: define the flight data structure
- Controllers: handle business logic
- Routes: define API endpoints
- Middleware: validate requests and manage pagination/sorting

## 📁 Folder Structure

```bash
src/
├── app.js
├── server.js
├── config/
│   └── db.js
├── controllers/
│   └── flightController.js
├── middleware/
│   ├── flightValidation.js
│   ├── paginationMiddleware.js
│   └── sortingMiddleware.js
├── models/
│   └── Flight.js
└── routes/
    └── flightRoutes.js
```

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Welcome route |
| GET | /api/flights | Get all flights |
| GET | /api/flights/:id | Get one flight by ID |
| POST | /api/flights | Create a new flight |
| PUT | /api/flights/:id | Update a flight |
| DELETE | /api/flights/:id | Delete a flight |

## 🔎 Query Parameters

Use these query parameters to control page size and page number:

```bash
GET /api/flights?page=2&limit=5
```

Sort flights by one of the allowed fields:

```bash
GET /api/flights?sort=price
GET /api/flights?sort=departureTime
GET /api/flights?sort=arrivalTime
```

You can filter flights using fields like:

```bash
GET /api/flights?source=Pune&destination=Delhi
GET /api/flights?airline=Air%20India
```

These parameters can be combined together:

```bash
GET /api/flights?source=Pune&sort=price&page=1&limit=10
```

## 🧪 Sample Requests

Get all flights:
```bash
GET /api/flights
```

Get flights with pagination:
```bash
GET /api/flights?page=2&limit=5
```

Get flights sorted by price:
```bash
GET /api/flights?sort=price
```

Filter and sort flights:
```bash
GET /api/flights?source=Pune&sort=price&page=1
```

## 🧾 Request Body Example

Create a new flight with the following JSON body:

```json
{
  "flightNumber": "AI101",
  "airline": "Air India",
  "source": "Pune",
  "destination": "Delhi",
  "departureTime": "2026-07-10T08:30:00.000Z",
  "arrivalTime": "2026-07-10T11:00:00.000Z",
  "price": 4500
}
```

## ✅ Response Example

Successful response for fetching flights:

```json
{
  "success": true,
  "data": [
    {
      "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
      "flightNumber": "AI101",
      "airline": "Air India",
      "source": "Pune",
      "destination": "Delhi",
      "departureTime": "2026-07-10T08:30:00.000Z",
      "arrivalTime": "2026-07-10T11:00:00.000Z",
      "price": 4500
    }
  ]
}
```

## 📏 Validation Rules

- Price must be greater than 0
- Source and destination cannot be the same
- Page must be an integer greater than or equal to 1
- Limit must be an integer between 1 and 100
- Sort must be one of: price, departureTime, arrivalTime

## 📡 HTTP Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 201 | Resource created |
| 400 | Invalid request or validation error |
| 404 | Resource not found |
| 500 | Internal server error |

## ⚙️ Installation Guide

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

4. Start the server:

```bash
npm run dev
```

The API will run on the port defined in your environment file.

## 💡 Engineering Decisions

Several design decisions were made to keep the project clean, modular, and easy to extend:

* **MVC Architecture:** The project follows the Model-View-Controller pattern to separate data models, request handling, and routing responsibilities.
* **Middleware-Based Validation:** Request validation is performed in middleware before controllers are executed, allowing controllers to focus solely on business logic.
* **Reusable Pagination:** Pagination parameters are validated once and attached to `req.pagination`, enabling controllers to access trusted values without repeating validation logic.
* **Controlled Sorting:** Sorting is restricted to a predefined whitelist of fields to prevent invalid database queries and ensure predictable API behavior.
* **Flexible Filtering:** Query parameters are passed directly to MongoDB after removing reserved parameters such as `page`, `limit`, and `sort`, allowing clients to filter flights dynamically without additional controller logic.
* **RESTful API Design:** Endpoints, HTTP methods, and status codes follow REST conventions to provide a consistent and predictable interface.


## 🌱 Future Improvements

Some possible improvements for the future:

- JWT authentication
- Role-based authorization
- Advanced filtering and search
- API documentation with Swagger
- Automated testing
- Docker support
- Deployment to cloud hosting
- Rate limiting

## 🎓 Key Learnings

This project helped me understand:

-  Designing RESTful APIs
- Structuring applications using MVC architecture
- Building reusable middleware
- Implementing request validation and error handling
- Working with MongoDB using Mongoose
- Designing flexible APIs with filtering,        pagination, and sorting
- Understanding the Express.js request lifecycle

## 👤 Author

## Yash Kulkarni
LinkedIN : https://www.linkedin.com/in/yash-kulkarni-174454335/
GitHub : https://github.com/yashk2712