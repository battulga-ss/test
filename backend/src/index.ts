import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import restaurantRoutes from "./routes/restaurants"

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(
 "mongodb+srv://blessyou100x_db_user:INXFlzZtwh8J1AsE@backend.b2ndaz2.mongodb.net/sample_restaurants"
)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err))

app.use("/restaurants", restaurantRoutes)

app.listen(5000,()=>{
 console.log("server running 5000")
})