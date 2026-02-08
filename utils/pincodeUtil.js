const getNearbyPincodes = (orderPincode) => {
    return [
        orderPincode,
        orderPincode + 1,
        orderPincode + 2
    ];
};

export default getNearbyPincodes;