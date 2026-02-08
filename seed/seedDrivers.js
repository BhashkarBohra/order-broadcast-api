import mongoose from "mongoose";
import 'dotenv/config'
import Driver from "../models/Driver.js";

await mongoose.connect(process.env.MONGO_URL);

await Driver.insertMany([
    {
        name: "User A",
        phoneNumber: "+917022141412",
        zipCodes: [123456, 123460]
    },
    {
        name: "User A",
        phoneNumber: "+918012345678",
        zipCodes: [123457, 123459]
    },
    {
        name: "User C",
        phoneNumber: "+919999999999",
        zipCodes: [560068, 560067]
    }
]);
console.log("Dummy drivers inserted");
process.exit();