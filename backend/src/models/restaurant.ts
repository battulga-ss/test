import { Schema, model } from "mongoose";


const addressSchema = new Schema(
  {
    building: { type: String },
    street: { type: String },
    zipcode: { type: String },
  },
  { _id: false } 
);

const restaurantSchema = new Schema(
  {
    name: { type: String, required: true },   
    cuisine: { type: String },               
    borough: { type: String },                
    address: { type: addressSchema },        
  },
  {
    collection: "restaurants",
   
  }
);

const Restaurant = model("Restaurant", restaurantSchema);

export default Restaurant;