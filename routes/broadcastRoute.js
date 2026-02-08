import express from 'express';
import Driver from '../models/Driver.js';
import getNearbyPincodes from '../utils/pincodeUtil.js';
import sendSMS from '../services/smsService.js';

const router = express.Router();

router.post("/broadcastOrder", async (req, res) => {
    try {
        const {orderPincode} = req.body;

        if (!/^[1-8][0-9]{5}$/.test(orderPincode)) {
            return res.status(400).json({message: "Invalid Indian pincode"});
        }

        const nearbyPincodes = getNearbyPincodes(Number(orderPincode));

        const drivers = await Driver.find({
            zipCodes: {$in: nearbyPincodes}
        });
        
        for (const driver of drivers) {
            await sendSMS(
                driver.phoneNumber,
                `New order available near pincode ${orderPincode}`
            );
        }

        res.json({
            message: "Order broadcast successful",
            notifiedDrivers: drivers.length
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({message: "Server Error"});
    }
})

export default router;