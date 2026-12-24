'use strict';
 const currency = new Map([
    ['USD','United States dollar'],['EUR','Euro'],['GB','Pound STerling']
 ]);

 currency.forEach(function(value,key,map){
     console.log(`${key}: ${value}`)
 });

 //set 
 const currenciesUniq = new Set(['USD','GBP','USD']);
 console.log(currenciesUniq);