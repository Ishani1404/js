//console.log("2">=1);
//basic conversion is best
//console.log(null==0)// not converted into number
//sometimes null gets converted to NaN and another times it
// get converted into 0 which created a problem
// should not be used
//console.log(null>=0);//js converts null to a number and then compares

//same with undefined
console.log(undefined>=0)
console.log(undefined==0)
console.log(undefined>0)
// should be avoided
//clean code is priority

//=== strict check
// not only compares the values but also the datatype

console.log("2"===2);