const person1 ={
     firstName : "Spongebobe",
     lastName : "Squarepants",
     age:30,
     isEmployed :true,
     sayhello: function(){
         console.log("hii I m spongebob!");
     }
}

const person2 ={
     firstName : "Patrik",
     lastName : "Star",
     age:42,
     isEmployed :false,
     sayhello: () => console.log("hii I m patrik"),
}
console.log(person1.firstName);
console.log(person2.firstName);
person1.sayhello();
person2.sayhello();


