import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import router from './routes/urlRoutes.routes.js';
import cors from 'cors';
dotenv.config()

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(cors())

mongoose.connect(process.env.MONGO_URI
    ).then(()=>{
    console.log("Connected to MongoDB");
}).catch(err=>{
    console.error("Error connecting to MongoDB: ", err);
})

app.use('/',router)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
