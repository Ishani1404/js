// primitive
// call by values
// 7 categories: String, number, boolean, null, undefined, Symbol(used to make a value unique), BigInt

// dynamically types or statistically typed 

const score = 100;
const scoreVlue = 100.3;

const isLoggedIn = false;
const temp = null
let user_email = undefined;

const id = Symbol('123')
const anotherid = Symbol('123')

console.log(id===anotherid);

const bigNumber = 23445445465445n
//big int ^

// Reference type/ non primitive
// Arrays, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name : "hitesh",
    age : 22,

}//object

//function
const myfunction = function(){
    console.log("hello  world");
}

console.log(typeof id);
// if a val is null then typeof will give "object" coz unique
// non primitive types all gives typesof = "object"
//function return type gives function object