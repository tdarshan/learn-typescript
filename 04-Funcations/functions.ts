function square(num: number) {

    // num.toUpperCase();
    // num();
    return num * num;
}


function greet (person: string = "Stragner") {
    // person*person;

    return `Hi there, ${person}!`;
}


const doSomething = (person: string, age: number, isFunny: boolean) => {}


square(3);
// square("asd");
// square(true);


greet("Ajay");
// greet(true);
// greet(324);

doSomething("Darshan", 23, true);
doSomething("Devanshi", 17, false);



// 21. Return type annotation
function square2 (num: number): number {
    return num*num;
}

function greet2 (person: string = "Stranger" ): string {
    return `Hi there, ${person}`;
}

const sum = (x: number, y: number): number => {
    return x+y;
}

const multiply = (x: number, y: number): number => {
    return x*y;
}

// 22. Anonymous Function Contextual Typing
const colors = ["red", "blue", "yellow"];
colors.map((color:string) => {
    return color.toUpperCase();
});


// 23. The Void Type
function printTwice(msg: string):void {
    console.log(msg);
    console.log(msg);
}


// 24. The Never Type
function makeError(msg: string): never {
    // return undefined;
    throw new Error(msg);
}

function gameLoop () {
    while(true) {
        console.log("Game Loop Running!");
    }
}

// 25. Function Type Exercise