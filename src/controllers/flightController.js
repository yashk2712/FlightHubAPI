const Flight = require("../models/Flight");

exports.createFlight = async(req, res) => {
    try{
        const flightData = req.body;
        const flight = await Flight.create(flightData);
        return res.status(201).json({
            success : true,
            data : flight
        });
    } catch (error){
        return res.status(500).json({
            success : false,
            message : error.message
        });
    }
};

exports.getAllFlights = async(req,res) => {
    try{
        const query ={...req.query};
        delete query.page;
        delete query.limit;
        delete query.sort;
        
       const { page,limit } = req.pagination;
       const skip = ( page - 1 ) * limit;
        
        const { sort } = req.sorting;

        const flights = await Flight.find(query)
        .sort({
            [sort] : 1
         })
        .limit(limit)
        .skip(skip);
        return res.status(200).json({
            success : true,
            data : flights
        })
    } catch (error){
        console.log("Error while fetching flights : ", error.message);
        return res.status(500).json({
            success : false,
            message : error.message
        });
    }
};

exports.getFlightById = async(req, res) => {
    try {
        const id = req.params.id;
        const flight = await Flight.findById(id);
        if(!flight){
            return res.status(404).json({
                success : false,
                message : "Flight not Found!"
            });
        }
        return res.status(200).json({
            success : true,
            data : flight
            });
        
    } catch (error){
        return res.status(500).json({
            success : false,
            message : error.message
        });
    }
};

exports.updateFlight = async(req, res) => {
    try {
        const id = req.params.id;
        const updatedData = req.body;
        const newFlightData = await Flight.findByIdAndUpdate(id,updatedData, {new : true});
        if (!newFlightData){
            return res.status(404).json({
                success : false,
                message : "New Flight Data not Found!"
            });
        }
        return res.status(200).json({
            success : true,
            data : newFlightData
        });
    } catch (error) {
        return res.status(500).json({
            success : false,
            message : error.message
        });
    }
};

exports.deleteFlight = async(req , res) => {
    try {
        const id = req.params.id;
        const deletion = await Flight.findByIdAndDelete(id);
        if(!deletion){
            return res.status(404).json({
                success : false,
                message : "Flight not found!"
            });
        }
        return res.status(200).json({
            success : true
        }
    );
    } catch (error) {
        return res.status(500).json({
            success : false,
            message : "Failed to Delete Flight!"
        });
    }
};