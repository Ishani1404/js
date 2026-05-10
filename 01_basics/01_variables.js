const accountId = 144553
let accountEmail = 'ishaniagarwal14@gmail.com' 
var accountPassword = "ishani@123" //scope in js wasnt a thing
let accountState; //undefined 
accountCity = "Jaipur"//possinle but not recommended to use without var, let or const because it becomes a global variable and can lead to bugs in larger codebases

//accountId = 1000 // not allowed because accountId is a constant
console.log(accountId);
accountEmail = 'hcverma@gmail.com'
accountPassword = "212121"
accountCity = "Mumbai"
console.table([accountEmail, accountPassword, accountCity, accountState])
/* 
prefer not to use var because of its function scope and hoisting issues. let and const are block scoped and do not have hoisting issues.
*/
