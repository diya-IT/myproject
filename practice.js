'use strict';
const res ={
     name :'Classic ItALIONA',
     location :"Via,Firezene , Italy",
     mainMenu:['Pizza','Pasta','Ristoo'],
     startMenu:['Italian','keeku','Chineese'],
     order: function (startIndex,mainIndex){
        return [this.mainMenu[startIndex],this.startMenu[mainIndex]];
     },
     openHours:{
        thu:{
            open:12,
            close:22,
        },
        fri:{
             open:11,
             close:23
        },
        sat:{
            open:0,
            close:24
        },
     },
     orderDelivery: function(obj){
     console.log(obj);
     },
};
res.orderDelivery({time:"22:30",address:"jkam",mainINdex:1,starterIndex:2});
let e = 233;
let f = 18;
const obj = {e:44,f:33};
//mutate the object how 
({e,f} = obj);
console.log(e,f);


const arr = [2,3,4];
const a = arr[0];
const b = arr[1];
const c = arr[2];

const [x,y,z] =arr;
console.log(x,y,z);
console.log(arr);

let [first,second] = res.mainMenu;
console.log(first,second);

[first,second] = [second,first];
console.log(first,second);
console.log(res.order(2,0));
const [starter,main] = res.order(2,0);
console.log(starter,main);
const {name,categories,openHours} =res;
console.log(name,location,openHours);
const { menu = [],startMenu:starters=[]} = res;
console.log(menu,starters);
const {fri:{open,close},} = openHours;
console.log(open,close);

const arr1 = [7,9,10];
const badArr = [1,2,arr[0],arr[1],arr[2]];
console.log(badArr);

const newArr = [1,2, ...arr];
console.log(newArr);
const newMenu = [...res.mainMenu,'Gnocci'];
console.log(newMenu);

const menu1 = [...res.startMenu,res.mainMenu];
console.log(menu1);

const add = function (...numbers) {
console.log(numbers);
}

add(2,3);
add(2,3,4,5);
const x1= [23,17,19];
add(...x);
