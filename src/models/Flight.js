const mongoose = require("mongoose");

//BluePrint creating part :
const flightSchema = new mongoose.Schema({
    flightNumber : {
        type : String,
        required : true,
        unique : true
    },
    airline : {
        type : String,
        required : true
    },
    source : {
        type : String,
        required : true
    },
    destination : {
        type : String,
        required : true
    },
    departureTime : {
        type : Date,
        required : true
    },
    arrivalTime : {
        type : Date,
        required : true
    },
    price : {
        type : Number,
        required : true,
        min : 1
    }
});

//actual Model creating part :
const Flight = mongoose.model("Flight", flightSchema);

module.exports = Flight;
