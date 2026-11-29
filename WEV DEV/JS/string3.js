//Strings are immutable (changes are not possilble )
let s = "ruchi";
let p =s[0]='p';
console.log(p);
console.log(s);

// STRING TRIM METHOD
let m = "   ruchi            ";
let r = m.trim();
console.log(r);
console.log(m);

// toUpperCase Method
let u = "Ruchi Rathore"
console.log(u.toUpperCase(u));


// toLowerCase Method
console.log(u.toLowerCase(u));


// indexof method of string
let idx = "ILoveMahadev";
console.log(idx.indexOf("Love"));
console.log(idx.indexOf("o"));
console.log(idx.indexOf("r"));


// string method chaining
let chain = "        Ruchu              ";
console.log(chain.trim().toUpperCase());


//  string slice method
let sli = "ILoveCoding";
console.log(sli.slice(5));
console.log(sli.slice(1,5));
console.log(sli.slice(-1));

// replace
console.log(sli.replace("Love","do"));
console.log(sli);

// repeate
console.log(sli.repeat(3));
console.log(sli);

// practice
let pr = "ILoveCollege";
console.log(pr.replace(5).replace("l","t").replace("l","t"));

