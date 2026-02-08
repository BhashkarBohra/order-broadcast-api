# Order Broadcast Notification API

This API broadcasts order notifications to delivery partners working near an order location, similar to how ride-hailing apps notify nearby drivers.

## Tech Stack
- Node.js
- Express.js
- MongoDB + Mongoose
- ES Modules (import/export)
- Mock SMS Service

## Features
- Validates Indian pincodes (6-digit)
- Finds nearby pincodes within 5 KM (mocked)
- Matches drivers using array intersection logic
- Sends SMS notifications using mock service
- Uses dummy data for assessment

## API Endpoint

POST /api/broadcastOrder

Request Body:
{
  "orderPincode": 560068
}

Response:
{
  "message": "Order broadcast successful",
  "notifiedDrivers": 2
}

## Project Structure
config/
models/
routes/
services/
utils/
seed/
index.js

## Setup Instructions
1. Clone the repository
2. Run npm install
3. Add .env file with MongoDB URI
4. Start MongoDB
5. Seed dummy data: node seed/seedDrivers.js
6. Run server: npx nodemon index.js

## Expected Flow
Order Pincode → Nearby Pincodes → Match Drivers → Send SMS

## Notes
- SMS service is mocked
- Pincode radius logic is mocked
- No real external services used