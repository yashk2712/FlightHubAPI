require("dotenv").config();

const app = require('./app');
const connectDB = require("./config/db");
const PORT = process.env.PORT;

async function startServer(){
    try{
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        })
    } catch (error){
        console.log("Failed to connect to MongoDB : ", error.message);
    }
}

startServer();
