'use strict';
const breeds = [
       {
         breed : 'German Shepherd',
         averageWeight:32,
         activit : ['fetch','swimming'],
       },
       {
          breed : 'German Shepherd',
         averageWeight:32,
         activit : ['fetch','swimming'],
       },
       {
          breed : 'Dalmatin',
         averageWeight:32,
         activit : ['running','fetch','agiliton'],
       },
       {
          breed : 'Husky',
         averageWeight:26,
         activit : ['running','agility','swimming'],
       },
       {
          breed : 'Poodle ',
         averageWeight:18,
         activit : ['agility','fetch'],
       }
];


//store the average weight of a husky 
const huskyWeight = breeds.find(breed => breed.breed === "Husky").averageWeight;
console.log(huskyWeight);

const dogBothActivities = breeds.find(breed => breed.activit.includes('fetch')&& breed.activit.includes('running')).breed;
console.log(dogBothActivities);



const breedactivi = [...new Set(
    breeds.filter(breed => breed.activit.includes("swimming")).flatMap(breed => breed.activit)
)]
console.log(breedactivi);


const owners = ['Jonas','Zash','Adam','marenda'];
console.log(owners.sort());
console.log(owners);

console.log(movements);
const x = new Array(7);
console.log(x);
x.fill(1,3,5);
console.log(x);


//array from 
const y = Array.from({length:7},() =>1);
console.log(y);

const dogs = [
     {weight: 22 , curFood: 250, owners:['Alice','Keaf','Pratik']},{weight:8, curFood: 200, owners:['Matilda ']},{weight:13,curFood : 256,owners:['Sarah','Leo']},{weight:32,curFood: 340, owners:['Miachel']}
];
 dogs.forEach(dog => (dog.recFood = Math.floor(dog.weight**0.75*28)));
 console.log(dogs);

const ownerToomuch = dogs.filter(dog => dog.curFood > dog.recFood).flatMap(dog => dog.owners);
console.log(ownerToomuch);
console.log()