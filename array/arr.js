let arr = ['a','b','c'];
console.log(arr.slice(2));
console.log(arr.splice(2));
//using splice we cam delete an element 
const arr2 = ['d','e','f'];
console.log(arr2.reverse());
const comb = arr.concat(arr2);
console.log(comb);
const com1 = [...arr,...arr2];
console.log(com1);
console.log(arr.at(0));
console.log(arr.slice(-1)[0]);
const movements = [200,300,450,-650,-130];
for (const movem of movements){
     if(movem > 0){
         console.log(`YOu deposited ${movem}`);
     }else{
           console.log(`You withdraw  ${Math.abs(movem)}`);
     }
}
//callback function 
movements.forEach(function(movem){
     
  if(movem > 0){
         console.log(`YOu deposited ${movem}`);
     }else{
           console.log(`You withdraw  ${Math.abs(movem)}`);
     }

});


console.log(arr.join("-"));
arr.push(30);
console.log(arr);

for(const [i,movement] of movements.entries()){
      if(movement > 0){
         console.log(`YOu deposited ${movement} ${i+1}`);
     }else{
           console.log(`You withdraw  ${Math.abs(movement)},${i+1}`);
     }
}




