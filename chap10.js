'use strict';
const bookings = [];
const createBooking = function (flightNum,numPassengers=14,price=199){
    //ES5 //numPassengers = numPassengers ||  1 ;
   // price = price || 199;
    const booking ={
         flightNum,
         numPassengers,
         price,
    };
    console.log(booking);
     bookings.push(booking);
     console.log(bookings);
}
createBooking('LHB23');
createBooking('Lh34',6,200);

//now passing by ref and the value 
const flight = 'LH234';
const jonas = {
     name : 'Jonas Schmedtan',
     passport : 365888484,
}
const checkIn = function(flightNum,passanger){
    //so here the flightNum is different varaiable 
     flightNum = 'LH32';
     passanger.name = 'Mr.' + passanger.name;
     console.log(flightNum,passanger.name);
     if(passanger.passport === 365888484){
         alert('CHecked in');
         console.log('Checked in');
     }else{
          alert('Wrong Passport');
          console.log('Wrong password');
     }
}
//same pointing to the object 

const newPassport = function (person){
     person.passport = Math.trunc(Math.random() * 1000000000000);

};
newPassport(jonas);
checkIn(flight,jonas);
//functions accepting the string 
const oneWord = function(str){
     return str.replace(/ /g,'').toLowerCase();
}
const upperFirstWord = function(str){
     const [first , ...others] = str.split('');
     const [firstvalue] = first.toLowerCase();
      return [firstvalue, ...others].join('');
}
const trans = function(str,fn){
     console.log(`Original strings : ${str}`);
      console.log(`Transformed Strings: ${fn(str)}`);
      console.log(`Transformed by: ${fn.name}`);
}

trans('Javascript is the best',upperFirstWord);
trans('Javascript is the best',oneWord);
const high5 = function(){
     console.log('❤️');
}

        var mySpan = document.createElement("span");
        mySpan.innerHTML = "This is my span!";

        mySpan.style.color = "black";
        document.body.appendChild(mySpan);

        alert("Why does the span change after this alert? Not before?");
mySpan.addEventListener('click',high5);
['Jonas','Martha','Adam'].forEach(high5);

const greet = function(greeting){
     return function(name){
         console.log(`Hey I m sure u are fine ${greeting} ${name}`)
     }
}
const greetHey = greet("cutieee❤️");
 greetHey("Amarya");

//not lets have a challange 
const greetArrr = greeting => name => console.log(`${greeting}${name}`);
greetArrr('Hi')('Jonas');

//the call and apply methods lets begin bro 
const lufthansa ={
     airline : 'Luhana',
     istcode : 'LH',
     bookings :[],
     book(flightnum,name){
         console.log(`${name} booked a seat on ${this.airline} flight${this.istcode}${flightnum}`);
         this.bookings.push({flight:`${this.istcode} ${flightnum},name`});
         console.log(bookings);
     }
};
lufthansa.book(239,'Jonas Welcome');
lufthansa.book(459,'Hey diya');
console.log(lufthansa);
const eurowings ={
     airline :'Eurowings',
     istcode:'value',
     bookings:[],
}
const book = lufthansa.book;
console.log(book);
console.log(book.call(eurowings,23,'Sarah Willams'));
console.log(bookings);
const swiss = {
     airline:'Swiss Air Lines',
     istcode:'kk',
     bookings :[],
};
console.log(book.call(swiss , 583 ,'Mary Cooper'));
const bookEW = book.bind(eurowings);
//it will point to the euroings 
bookEW(23,'STeven Williams');
const bookLH = book.bind(lufthansa);
bookLH(50,'EWE');



//WITH EVENT LISTENER 
lufthansa.plane = 300;
lufthansa.buyplane = function () {
     console.log(this);
     this.plane++;
     console.log(this.plane);
}
document.querySelector('.buy').addEventListener('click',lufthansa.buyplane.bind(lufthansa));
//so whenever u are binding having a function then bidn and whatever the value are assigning 
const addTax = (rate , value) => value + value * rate ;
console.log(addTax(10,0.23));
const addVat = addTax.bind(null,0.23);
//it will retirn the function okay 

console.log(addVat(1000));
//this bind works same as the higher order functions 
const addTaxRate = function(rate) {
     return function(value){
         return value + value * rate;
     }
}
console.log(addTaxRate(100)(200));
const poll ={
     question : 'What is your favourite programming languges ? ',
     options : ['0:Javascript','1:Python','2:Rust','3:C++'],
     answers : new Array(4).fill(0),
     registerNum(){
        const answer = prompt(`${this.question}\n`);
            if(answer=== '0:Javascript'){
                this.answers[0]++;
                console.log(this.answers[0]);
            }else if(answer === '1:Python'){
                  this.answers[1]++;
                   console.log(this.answers[1]);
            }else if(answer === '2:Rust' ){
                  this.answers[2]++;
                   console.log(this.answers[2]);
            }else if(answer ===  '3:C++' ){
                  this.answers[3]++;
                  console.log(this.answers[3]);
            }else{
                 console.log('your prompt doesnt match with the optio');
            }
            this.displayResults();
            this.displayResults('string');
     },
     displayResults(type = 'array'){
         if(type === 'array'){
             console.log(this.answers);
         }else if(type === 'string'){
             console.log(`Poll reuqest are ${this.answers.join(', ')}`);
         }
     }
}
poll.registerNum();
document.querySelector('.poll').addEventListener('click',poll.registerNum.bind(poll));


const secureBooking = function(){
      let passangers =0;
      return function(){
         passangers++;
         console.log(`${passangers} passangers`)

      }
}
const booking = secureBooking();
console.log(booking());


let f;
const g = function(){
     const a =23;
     f = function(){
         console.log(a*2);
     };
};
const h = function(){
     const b = 777;
     f = function(){
         console.log(b*2);
     }
}

g();
f();
console.dir(f);



//challange 
(function(){
 document.querySelector('body').addEventListener('click',function(){
     mySpan.style.color='red';
 })
})();