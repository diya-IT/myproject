
function concat3(string1, string2, string3, separator) {
    let value = [string1,string2,string3];
    let str = value.join(separator);
    console.log(value.join(separator));
    //let str = value.join(separator);
    return str;
  //  console.log(str);
}
console.log(concat3("HTML","CSS","JavaScript",","));

