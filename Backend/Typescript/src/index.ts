/**
 * ============================================================================
 *                           TypeScript Fundamentals
 * ============================================================================
 *
 * TypeScript is a superset of JavaScript that adds static typing.
 * It helps detect errors during development instead of at runtime.
 *
 * Common Types:
 * - string
 * - number
 * - boolean
 * - null
 * - undefined
 * - any
 * - unknown
 * - void
 * - never
 * - enum
 * - tuple
 * - interface
 * - type
 * - class
 * - generics
 * ============================================================================
 */

/* ============================================================================
 * 1. Primitive Types
 * ========================================================================== */

const message: string = "Hello TypeScript";
const age: number = 21;
const isStudent: boolean = true;

console.log(message);
console.log(age);
console.log(isStudent);

/* ============================================================================
 * 2. String Concatenation
 * ========================================================================== */

const firstName: string = "Rahul";
const score: number = 5;

console.log(firstName + score); // Rahul5

// ❌ Invalid
// console.log(firstName - score);

/* ============================================================================
 * 3. Arrays
 * ========================================================================== */

const numbers: number[] = [1, 2, 3, 4, 5];

numbers.push(6);

// ❌ Error
// numbers.push("Rahul");

console.log(numbers);

/* ============================================================================
 * 4. Tuples
 * ========================================================================== */

const employee: [string, number] = ["Rahul", 25];

console.log(employee);

// ❌ Error
// const invalidTuple: [string, number] = ["Rahul", "25"];

/* ============================================================================
 * 5. Void
 * ========================================================================== */

function greet(): void {
  console.log("Namaste Duniya");
}

greet();

/* ============================================================================
 * 6. Unknown
 * ========================================================================== */

let value: unknown = "Hello TypeScript";

value = true;
value = "Learning TypeScript";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}

/* ============================================================================
 * 7. Any
 * ========================================================================== */

let anything: any = 10;

anything = "Hello";
anything = true;
anything = [1, 2, 3];

console.log(anything);

/* ============================================================================
 * 8. Type Alias
 * ========================================================================== */

type User = {
  name: string;
  age: number;
  isAdmin: boolean;
};

const user: User = {
  name: "Ravi",
  age: 25,
  isAdmin: true,
};

console.log(user);

/* ============================================================================
 * 9. Function with Custom Type
 * ========================================================================== */

function getUserInfo(user: User): void {
  console.log(`
Name     : ${user.name}
Age      : ${user.age}
Role     : ${user.isAdmin ? "Admin" : "User"}
`);
}

getUserInfo(user);

/* ============================================================================
 * 10. Never
 * ========================================================================== */

function throwError(message: string): never {
  throw new Error(message);
}

// Uncomment to see never in action.
// throwError("Something went wrong!");