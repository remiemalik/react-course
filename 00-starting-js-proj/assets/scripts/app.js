
// use specific 
//import { apiKey , apkiSecondKey }  from './util.js'

// use default
import defaultTest from './util.js';

// use full file
import * as util from './util.js';

// use specific other name
import { apiKey , apkiSecondKey as badKeyname }  from './util.js'

function print(name = "Person"){

    console.log("Hello " + name);
}

console.log("My api key is; " + apiKey);
console.log("hello");
console.log("The deffault valeu is" + util.apiKey);

console.log(10 /5);
console.log(10 === 10);

function greetings(userName, message){

    return "Hi i am " + userName + " " + message;
}


export default (username, message ) =>{

    console.log("Hello");

    return username + message;
}

const multiply = (number) => {
    return number * 10
}

print("Remie");
print();

let message = greetings("Remie", "39 years old");
console.log(multiply(10));

console.log((10));


class Person{
   age;
   name;

   constructor(name, age){
    this.name = name;
    this.age = age;

   }

   greet(){
    console.log("Wel done: " + this.name);
   }
}

const firstPerson = new Person("Remie", 39);

console.log(firstPerson.name + " " + firstPerson.age);

const leon = new Person("Leon", 41)

leon.greet();


const hobbies = ["Sports", "Cooking", "Reading"];

hobbies.push("Working");
console.log(hobbies[2]);

const index = (hobbies.findIndex(item => {
    return item === "Sports";
}));

const editedHobbies = hobbies.map(item => item + "!");

console.log(index);
console.log(editedHobbies);

const userNameData = ["Remie" , "Malik"];

const [firstName, lastName] = ["Remie" , "Malik"];

console.log(firstName);
console.log(lastName);

const {name: userName, age: ageUserName} = {
    name : "Max",
    age: 34
}

console.log(userName);
console.log(ageUserName);

const newHobbies = ["Gaming"];

const mergedHobbies = [...hobbies, ...newHobbies];

console.log(mergedHobbies);

for (const test of mergedHobbies){
    console.log(test);
}

function handleTimeout(){
    console.log("Timed out!");
}

const handleTimeout2 = () => {
    console.log("Time out again!")
};

setTimeout(handleTimeout, 2000);

setTimeout(() => {
    console.log("Hello again!")
}, 2000);


function greeter (greetFN){
    greetFN();
}

greeter(handleTimeout);

greeter(() => {console.log("Hello gentelmen")});

function init(){
    function greet(){
        console.log("Hello world")
    }

    greet();
}

init();








