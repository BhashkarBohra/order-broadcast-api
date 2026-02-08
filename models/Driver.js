import mongoose from "mongoose";

const driverSchema = new mongoose.Schema({
    name: String,
    phoneNumber: String,
    zipCodes: [Number]
});

export default mongoose.model("Driver", driverSchema);