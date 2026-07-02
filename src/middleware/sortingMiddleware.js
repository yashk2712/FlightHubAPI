function sortingMiddleware(req, res, next){
    const sort = req.query.sort;

    if (!sort){    
     req.sorting = {
        sort : null
     };
        return next();
    }


    if (!
        ((sort === "price") ||
        (sort === "departureTime") ||
        (sort === "arrivalTime"))
    ){
        return res.status(400).json({
            success : false,
            message : "Invalid Sorting data!"
        });
    }

    req.sorting = {
        sort
    }
    next();
}
module.exports = sortingMiddleware;