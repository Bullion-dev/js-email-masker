//email masker
function maskEmail(email) {
    let atIndex = email.indexOf('@');//find index of '@' symbol 
    let username = email.slice(0, atIndex);//get username part
    let domain = email.slice(atIndex);//get domain including '@'

   // If username is very short (1 or 2 characters)
    if (username.length <= 2) {
        // Just show the first letter and then the domain
        return username[0] + "*" + domain;
    } else {
        // Your original logic for longer usernames
        let maskedUsername = username[0] + "*".repeat(username.length - 2) + username[username.length - 1];
        return maskedUsername + domain;
    }
}
//example usage
let email = "apple.pie@gmail.com";
console.log(maskEmail(email)); 