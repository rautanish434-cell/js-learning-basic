const accountId = 144553;
let accountEmail = "syz.com";
var accountPassword = "12345";
accountCity = "Janakpur";
let accountState;

// accountId = 2 Not allowed

accountEmail = "abc.com";

accountPassword = "212215252";

accountCity = ("Kathnamdu");

console.log(accountId);

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);

/*
Prefer not to use var because of issue in block and functional scope
*/

