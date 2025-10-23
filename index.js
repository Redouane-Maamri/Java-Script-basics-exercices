// exercice 1 : 


var x = 5
let y = 10
const z = 15

x=10;
y=15;
z=5;  //z constante ne peux pas etre modifier avec une autre valeur

console.log(x)
console.log(y)
console.log(z)

// exercice 2 : 

function testScope() {
    if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
    }
    console.log(a);
    console.log(b); // Parce que var visible partout , let visible juste dans le bloc de condition
    }
    testScope();


// exercice 3 : 

function sayHello(name) {
    return `Bonjour ${name}`;
    }
    const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("redouane"))
console.log(sayHelloArrow('sami'))

// exercice 4 : 

const person = {
    name: "Sara",
    sayHello: function () {
    console.log("Bonjour " +  this.name);
    },
    sayHelloArrow: () => {
    console.log("Bonjour" + this.name);
    },
    };
    person.sayHello();
    person.sayHelloArrow();  //this dans exemple 1 se lie a objet person , dana sayHelloArrow this  n'est pas relie a une objte direct




import message, { PI, carre } from "./mathUtile.js";

message(); 
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));
