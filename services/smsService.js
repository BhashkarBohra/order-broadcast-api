const sendSMS = async (phoneNumber, message) => {
    console.log("Mock SMS Sent");
    console.log("To:", phoneNumber);
    console.log("Message:", message);

    return Promise.resolve({success: true});
};

export default sendSMS;