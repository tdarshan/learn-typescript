"use strict";
function square(num) {
    // num.toUpperCase();
    // num();
    return num * num;
}
function greet(person = "Stragner") {
    // person*person;
    return `Hi there, ${person}!`;
}
const doSomething = (person, age, isFunny) => { };
square(3);
// square("asd");
// square(true);
greet("Ajay");
// greet(true);
// greet(324);
doSomething("Darshan", 23, true);
doSomething("Devanshi", 17, false);
// 21. Return type annotation
function square2(num) {
    return num * num;
}
function greet2(person = "Stranger") {
    return `Hi there, ${person}`;
}
const sum = (x, y) => {
    return x + y;
};
const multiply = (x, y) => {
    return x * y;
};
// 22. Anonymous Function Contextual Typing
const colors = ["red", "blue", "yellow"];
colors.map((color) => {
    return color.toUpperCase();
});
// 23. The Void Type
function printTwice(msg) {
    console.log(msg);
    console.log(msg);
}
