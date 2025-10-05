let movieTitle: string = "Chaava";

console.log(movieTitle);

movieTitle = "Kaantara";

// movieTitle = 9;
console.log(movieTitle);
movieTitle.toUpperCase();

console.log(movieTitle.toUpperCase());


// 13. Numbers and Booleans
let numCatLives: number = 9;
numCatLives += 1;
// numCatLives = "zero";


let gameOver: boolean = false;
gameOver = true;
// gameOver = "true";




// 15. Type Inference

let x = 27;
x = 28;
// x = "Twenty Nine";


let isFunny = false;
isFunny = true;
// isFunny = "asd";



// 16. The Any Type
// let thing: any = "hello";
// thing = 1;
// thing = false;
// thing();
// thing.toUpperCase();


// 17. Delayed Initialization & Implicit Any
const movies = ["Arrival", "Kantara", "BOB", "Chaava"];
let foundMovie: string;

for(let movie of movies) {
    if(movie == "Kantara") {
        foundMovie = "Kantara";
    }
}