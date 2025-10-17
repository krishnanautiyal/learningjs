const { log } = require("console")

const accountId= 123232
let accountEmail = "javalearner@java"
var accountPassword  = "qwerty"
accountCity = "delhi"

//accountId = 123   // not allowed to reassign a const
 
console.log(accountId);

let abc

console.table([accountEmail,accountId,accountPassword, accountCity, abc]);

//only declared variables are printed as undefined;