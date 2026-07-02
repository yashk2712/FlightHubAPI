function paginationMiddleware(req,res,next){
    let page = req.query.page || 1;
    let limit = req.query.limit || 10;

    page = Number(page);
    limit = Number(limit);

    if(
        (isNaN(page)) ||
        (!Number.isInteger(page)) ||
        (page < 1)
    ){
        return res.status(400).json({
            success : false,
            message : "Invalid page number."
        });
    }

    if(
         (isNaN(limit)) ||
        (!Number.isInteger(limit)) ||
        (limit < 1) || (limit > 100)
    ){
        return res.status(400).json({
            success : false,
            message : "Invalid limit."
        });
    }
    
    req.pagination = {
        page,
        limit
    };
    next();

}

module.exports = paginationMiddleware;