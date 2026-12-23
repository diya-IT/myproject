'use strict';
console.log(3|| 'Jonas');
console.log('' || 'Jonas');
const resturant =  {
     name : ['P','K','G','H'],
     orderPizza :['Italian','Spegdy','Mushroom'],
}
console.log(resturant);
resturant.numGuestes =0;
const guests = resturant.numGuestes || 10;
console.log(guests);
// nullish 
const guests1 = resturant.numGuestes ?? 10;
console.log(guests1);