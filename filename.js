"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.myFunction = exports.MyClass = void 0;
var isDone = false; //boolean
var count = 42; //int / num
var LanguageName = "TypeScript"; //string
var list = [1, 2, 3]; //list
var tuple = ["hello", 10]; //arrays
var notSure = 4; //any, dynamic type
var nothing = undefined; //void for funcs
var u = undefined; //undefined
var n = null; //null
console.log(isDone);
//advanced data types
//union
//allows a var to hold nultiple types
var value = "hello";
value = 42;
console.log(value);
var obj = {
    a: 10,
    b: "hello"
};
console.log(obj);
//literal  types
//restricts a var to a set of specific val
var direction = "left";
console.log(direction);
var id = "123";
console.log(id);
//funcs
//takes x and y as int / num then expects num / int as output
function add(x, y) {
    return x + y;
}
console.log(add(5, 10));
//options and default params
function greet(name, greeting) {
    if (greeting === void 0) { greeting = "Hello"; }
    return "".concat(greeting, ", ").concat(name);
}
console.log(greet("Aric"));
//arrow funcs
var x = function (a, b) { return a + b; };
//takes a and b as int and returns a + b
var y = function (name) {
    return "Hello, ".concat(name);
};
var person = {
    name: "Alice",
    age: 30,
    greet: function () {
        console.log("Hello, my name is ".concat(this.name));
    },
};
console.log(person);
//classes
var Animal = /** @class */ (function () {
    function Animal(name) {
        this.name = name;
    }
    Animal.prototype.speak = function () {
        console.log("".concat(this.name, " makes a noise."));
    };
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog(name, breed) {
        var _this = _super.call(this, name) || this;
        _this.breed = breed;
        return _this;
    }
    Dog.prototype.speak = function () {
        console.log("".concat(this.name, " barks."));
    };
    return Dog;
}(Animal));
var dog = new Dog("Rex", "Labrador");
dog.speak();
//generics 
//allows to write reusable components that work with variety 
//of types without sacrificing type safety
function identity(arg) {
    return arg;
}
var output = identity("hello");
console.log(output);
var Box = /** @class */ (function () {
    function Box(value) {
        this.value = value;
    }
    return Box;
}());
var box = new Box(42);
console.log(box);
var partialUser = { name: "GeeksforGeeks" };
console.log(partialUser);
//type assertions
//override the compiler's type inference and 
// explicitly tell it what type a value is.
var someValue = "this is a string";
var strLength = someValue.length;
console.log(strLength); //16 includes char and space
//modules
//export
var MyClass = /** @class */ (function () {
    function MyClass() {
    }
    return MyClass;
}());
exports.MyClass = MyClass;
var myFunction = function () { };
exports.myFunction = myFunction;
// Explanation:
// `on${...}`            -> string must start with "on"
// Capitalize<string>    -> first letter must be uppercase
