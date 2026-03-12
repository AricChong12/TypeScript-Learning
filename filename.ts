let isDone: boolean = false;  //boolean
let count: number = 42;   //int / num
let LanguageName: string = "TypeScript";   //string
let list: number[] = [1, 2, 3];  //list
let tuple: [string, number] = ["hello", 10];  //arrays
let notSure: any = 4;  //any, dynamic type
let nothing: void = undefined;  //void for funcs
let u: undefined = undefined;  //undefined
let n: null = null;     //null

console.log(isDone);

//advanced data types
//union
//allows a var to hold nultiple types
let value: string | number = "hello";
value = 42;

console.log(value);

//intersection
//combines multiple types into one
type A = { a: number };
type B = { b: string };
type C = A & B; //{a: number, b: string}

const obj: C = {
    a: 10,
    b: "hello"
};

console.log(obj);

//literal  types
//restricts a var to a set of specific val
let direction: "left" | "right" | "up" | "down" = "left";

console.log(direction);


//type aliases
//allows you to create a new name for an existing type
type StringOrNumber = string | number;
let id: StringOrNumber = "123";

console.log(id);


//funcs
//takes x and y as int / num then expects num / int as output
function add(x: number, y: number): number {
    return x + y;
}

console.log(add(5, 10));

//options and default params
function greet(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}`;
}

console.log(greet("Aric"));


//arrow funcs
const x = (a: number, b: number) => a + b;
//takes a and b as int and returns a + b

const y = (name: string) => {
    return `Hello, ${name}`;
}


//interfaces
//define a contract or shape for data, specify properties 
//and methods

interface Person {
    name: string;
    age: number;
    greet(): void;
}


const person: Person = {
    name: "Alice",
    age: 30,
    greet() {
        console.log(`Hello, my name is ${this.name}`);
    },

};


console.log(person);


//classes
class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    speak(): void {
        console.log(`${this.name} makes a noise.`);
    }
}

class Dog extends Animal {
    breed: string;

    constructor(name: string, breed: string) {
        super(name);
        this.breed = breed;
    }

    speak(): void {
        console.log(`${this.name} barks.`);
    }
}

const dog = new Dog("Rex", "Labrador");
dog.speak();



//generics 
//allows to write reusable components that work with variety 
//of types without sacrificing type safety

function identity<T>(arg: T): T {
    return arg;
}

let output = identity<string>("hello");
console.log(output);

class Box<T> {
    value: T;

    constructor(value: T) {
        this.value = value;
    }
}

const box = new Box<number>(42);
console.log(box);

//utility types
//a set of pre-defined type transformations that 
// perform common operations on types.

//Partial<T> is a utility type that takes a type T and constructs 
// a new type where all properties of T are optional.

interface User {
    name: string;
    age: number;
}
const partialUser: Partial<User> = { name: "GeeksforGeeks" };

console.log(partialUser);


//type assertions
//override the compiler's type inference and 
// explicitly tell it what type a value is.
let someValue: any = "this is a string";
let strLength: number = (someValue as string).length;

console.log(strLength); //16 includes char and space

//modules
//export
export class MyClass { /* ... */ }
export const myFunction = () => { /* ... */ };

//import
//import { MyClass, myFunction } from "./myModule";

//conditional types
type NonNullable<T> = T extends null | undefined ? never : T;
// Explanation:
// T extends null | undefined  -> checks if T is null or undefined
// ? never                     -> if true, remove that type (never means impossible value)
// : T                         -> otherwise keep the type



//mapped types
type Readonly<T> = {
    readonly [P in keyof T]: T[P];
};

// Explanation:
// keyof T        -> gets all keys of type T
// P in keyof T   -> loops over every property
// T[P]           -> keeps the same type of each property
// readonly       -> makes each property immutable


//template literal types
type EventName = `on${Capitalize<string>}`;

// Explanation:
// `on${...}`            -> string must start with "on"
// Capitalize<string>    -> first letter must be uppercase
