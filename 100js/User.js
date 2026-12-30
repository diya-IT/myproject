 
function getUserObject(firstName, lastName, age) {
    const user = {firstName:firstName , lastName :lastName,age :age };
    Object.create(user);
   let value1 = user.firstName;
   let value2 = user.age;
   return {value1,value2};
}
console.log(getUserObject("John","Doe",31));