
function getBusinessAddress(business) {
    let value = `${bussiness.address.street}, number ${bussiness.address.number},${bussiness.address.zipCode}`;
    return value;
}
const bussiness = {
     address : { number: 3, street: "Avenuepark", zipCode: 123500},
     name : "100 Functions ltd."
};
console.log(getBusinessAddress(bussiness));