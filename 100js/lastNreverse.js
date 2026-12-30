
//returning a reverse string 
function lastNRevert(text, n) {
    let value = text.slice(n);
    console.log(value);
    let lastreturn = value.split('').reverse().join('');
    console.log(lastreturn);
    return lastreturn;
}
console.log(lastNRevert("T-shirts",4))