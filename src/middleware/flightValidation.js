function validatePrice(req) {
    if(req.body.price === undefined){
        return true;
    }
  return req.body.price > 0;
}

function validateSourceDestination(req) {
  if (!(req.body.source && req.body.destination)) {
    return true;
  }
  return req.body.source != req.body.destination;
}

function validateFlight(req, res, next) {
  if (!validatePrice(req)) {
    return res.status(400).json({
      success: false,
      message: "Invalid Price entered",
    });
  }
  if (!validateSourceDestination(req, res, next)) {
    return res.status(400).json({
      success: false,
      message: "Source and Destination can't be the same",
    });
  }
  return next();
}

module.exports = validateFlight;
