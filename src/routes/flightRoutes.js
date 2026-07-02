const express = require("express");
const flightController = require("../controllers/flightController");
const validateFlight = require("../middleware/flightValidation");
const paginationMiddleware = require("../middleware/paginationMiddleware");
const sortingMiddleware = require("../middleware/sortingMiddleware");
const router = express.Router();

router.get("/flights", paginationMiddleware, sortingMiddleware, flightController.getAllFlights);
router.get("/flights/:id", flightController.getFlightById);
router.post("/flights",validateFlight,flightController.createFlight);
router.put("/flights/:id",validateFlight, flightController.updateFlight);
router.delete("/flights/:id", flightController.deleteFlight);

module.exports = router;
