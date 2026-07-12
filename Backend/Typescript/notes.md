# 🚀 TypeScript - Day 1
# 📚 Table of Contents

## 🚀 Introduction
- [📖 What is TypeScript?](#-what-is-typescript)
- [✨ Key Features of TypeScript](#-key-features-of-typescript)
- [💡 Why Learn TypeScript?](#-why-learn-typescript)

---

## 📘 Part 2
- [🤔 Why was TypeScript Created?](#-why-was-typescript-created)
- [🚨 Problems with Large JavaScript Applications](#-problems-with-large-javascript-applications)
- [⚡ JavaScript vs TypeScript](#-javascript-vs-typescript)
- [🔄 Dynamic Typing](#-dynamic-typing)
- [🔒 Static Typing](#-static-typing)

---

## ⚙️ Part 3
- [⚙️ How TypeScript Works](#️-how-typescript-works)
- [🔄 TypeScript Compilation Process](#-typescript-compilation-process)
- [🌐 Why Can't Browsers Run TypeScript?](#-why-cant-browsers-run-typescript)
- [🔍 What Does the TypeScript Compiler Do?](#-what-does-the-typescript-compiler-do)
- [📦 Installing TypeScript](#-installing-typescript)
- [📁 Creating Your First TypeScript File](#-creating-your-first-typescript-file)
- [📂 Typical Project Structure](#-typical-project-structure)
- [⚙️ What is tsconfig.json?](#️-what-is-tsconfigjson)

---

## 💻 Part 4
- [🔤 Primitive Types](#-primitive-types)
- [🎯 Why Explicit Type Annotations?](#-why-explicit-type-annotations)
- [🧠 Type Inference](#-type-inference)
- [➕ String Concatenation](#-string-concatenation)

---

## 📦 Part 5
- [📦 Arrays](#-arrays)
- [📌 Tuples](#-tuples)
- [📊 Array vs Tuple](#-array-vs-tuple)

---

## 🚀 Part 6
- [🚫 Void](#-void)
- [❓ Unknown](#-unknown)
- [⚠️ Any](#️-any)
- [📊 Any vs Unknown](#-any-vs-unknown)

---

## 🏷️ Part 7
- [🏷️ Type Alias](#️-type-alias)
- [🔧 Functions with Custom Types](#-functions-with-custom-types)
- [💥 Never](#-never)

---

## 🎯 Part 8
- [📊 Type Comparison Cheat Sheet](#-type-comparison-cheat-sheet)
- [💡 Best Practices](#-best-practices)
- [❌ Common Beginner Mistakes](#-common-beginner-mistakes)
- [🎯 Interview Questions](#-interview-questions)
- [📚 Resources](#-resources)
- [📝 Day 1 Summary](#-day-1-summary)
- [🚀 What's Next?](#-whats-next)
> **"The best time to catch a bug is before your code runs."**

Welcome to **Day 1** of my **TypeScript Learning Journey**.

In this session, I explored the fundamentals of TypeScript, understood why it was created, how it differs from JavaScript, and implemented my first strongly typed programs using primitive types, arrays, tuples, custom types, and functions.

---

# 📖 What is TypeScript?

TypeScript is an **open-source programming language** developed and maintained by **Microsoft**.

It is a **superset of JavaScript**, meaning every valid JavaScript program is also a valid TypeScript program. TypeScript extends JavaScript by adding powerful features such as **static typing**, interfaces, enums, generics, and improved tooling support.

Unlike JavaScript, TypeScript can detect many errors during development, making applications more reliable and easier to maintain.

> **Definition:**  
> TypeScript is a statically typed superset of JavaScript that compiles into plain JavaScript.

---

# ✨ Key Features of TypeScript

- ✅ Static Typing
- ✅ Better Code Readability
- ✅ Compile-Time Error Checking
- ✅ Excellent IDE Support
- ✅ Intelligent Auto Completion
- ✅ Easier Refactoring
- ✅ Object-Oriented Programming Support
- ✅ Interfaces & Type Aliases
- ✅ Generics
- ✅ Improved Code Maintainability

---

# 💡 Why Learn TypeScript?

Modern applications are becoming increasingly large and complex.

When working on projects with thousands of files and multiple developers, JavaScript's dynamic nature can introduce bugs that are difficult to detect.

TypeScript solves this by catching many errors before the code is executed.

This leads to:

- Fewer runtime errors
- Better collaboration
- Easier debugging
- Cleaner code
- Improved scalability

---

# 🎯 Learning Objectives

By the end of Day 1, I learned:

- What TypeScript is
- Why TypeScript was created
- JavaScript vs TypeScript
- Dynamic vs Static Typing
- How TypeScript Compiles
- Primitive Types
- Arrays
- Tuples
- `void`
- `unknown`
- `any`
- Type Aliases
- Strongly Typed Functions
- `never`

---

# 📌 What I Built Today

Today's practical implementation includes:

- Primitive Data Types
- String Concatenation
- Arrays
- Tuples
- Void Functions
- Unknown Type
- Any Type
- Type Alias
- Functions with Custom Types
- Never Type

The complete implementation can be found inside:

```text
Day-1/
│
├── README.md
└── index.ts
```

---

# 📚 What is Static Typing?

Static Typing means **the type of a variable is known before the program executes**.

Example:

```ts
let age: number = 21;
```

Now if we write

```ts
age = "Twenty One";
```

TypeScript immediately reports:

```text
Type 'string' is not assignable to type 'number'.
```

Instead of discovering bugs during runtime, TypeScript catches them while writing code.

This is one of the biggest reasons companies prefer TypeScript for large-scale applications.

---

# 🤔 Why was TypeScript Created?

Imagine you're building a real-world project like **Moodify**, an e-commerce platform, or any large-scale web application.

You create a simple JavaScript function:

```js
function add(a, b) {
    return a + b;
}
```

Everything works perfectly.

```js
add(10, 20);
```

**Output**

```text
30
```

Later, another developer accidentally writes:

```js
add("10", 20);
```

**Output**

```text
1020
```

## ❓ Why Did This Happen?

JavaScript is **dynamically typed**.

When one operand is a string, JavaScript automatically converts the other operand into a string and performs **string concatenation**.

Instead of:

```text
10 + 20 = 30
```

JavaScript performs:

```text
"10" + "20" = "1020"
```

The program doesn't produce an error.

Instead, it silently returns an incorrect result.

This kind of issue may remain unnoticed until testing or even after deployment.

---

## ✅ The Same Example in TypeScript

```ts
function add(a: number, b: number) {
    return a + b;
}

add("10", 20);
```

Immediately, the TypeScript compiler reports:

```text
Argument of type 'string' is not assignable to parameter of type 'number'.
```

The application doesn't even compile.

The mistake is caught **before the code reaches production**.

This is the primary reason TypeScript exists.

---

# 🚨 Problems with Large JavaScript Applications

Small JavaScript projects are usually easy to manage.

However, enterprise applications can contain:

- Thousands of files
- Hundreds of developers
- Millions of lines of code

Imagine an object like this:

```js
const user = {
    name: "Basak",
    age: 21
};
```

Another developer changes:

```js
user.age
```

to

```js
user.userAge
```

Now imagine hundreds of files still use:

```js
user.age
```

JavaScript won't warn you.

You'll only discover the issue when that part of the application executes.

Finding every broken reference manually becomes time-consuming.

---

## ✅ How TypeScript Solves This

With TypeScript, every property has a defined type.

If you rename a property:

```ts
age
```

to

```ts
userAge
```

The compiler immediately highlights every file where the old property is still being used.

This makes refactoring significantly safer and faster.

---

# ⚡ JavaScript vs TypeScript

| JavaScript | TypeScript |
|------------|------------|
| Dynamically Typed | Statically Typed |
| Errors Found at Runtime | Errors Found During Development |
| Weak Type Checking | Strong Type Checking |
| Directly Executed by Browser | Compiled into JavaScript |
| Better for Small Scripts | Better for Medium & Large Applications |
| Limited IDE Support | Excellent IDE Support |
| Less Maintainable in Large Projects | Easier to Maintain |
| Easier to Start | Easier to Scale |

---

# 🔄 Dynamic Typing

JavaScript uses **Dynamic Typing**.

This means the type of a variable is determined while the program is running.

Example:

```js
let score = 95;

score = "Ninety Five";
score = true;
score = [];
score = {};
```

All of these assignments are perfectly valid in JavaScript.

Because variables can change their type at any time, accidental bugs become more likely in large applications.

### Advantages

- Less code to write
- Flexible
- Great for rapid prototyping

### Disadvantages

- More runtime errors
- Harder debugging
- Difficult maintenance
- Less predictable code

---

# 🔒 Static Typing

TypeScript introduces **Static Typing**.

The type of a variable is known before the application runs.

Example:

```ts
let score: number = 95;
```

Now if we write:

```ts
score = "Ninety Five";
```

The compiler immediately reports:

```text
Type 'string' is not assignable to type 'number'.
```

The program cannot compile until the error is fixed.

This significantly reduces runtime bugs.

### Advantages

- Early error detection
- Better readability
- Safer refactoring
- Excellent IntelliSense
- Better maintainability
- Easier teamwork

---

# 🧠 Dynamic vs Static Typing

| Dynamic Typing | Static Typing |
|---------------|---------------|
| Type is determined at runtime | Type is determined during development |
| Variables can change type freely | Variables must follow their declared type |
| More flexible | More predictable |
| Easier for beginners | Better for large applications |
| Errors appear while running | Errors appear before execution |

---

# 💼 Why Companies Prefer TypeScript

Many modern companies use TypeScript because it improves both development speed and code quality.

### Major Benefits

- 🚀 Fewer runtime bugs
- 🧠 Better developer experience
- 📖 Self-documenting code
- 🔍 Easier debugging
- 🛠️ Safe refactoring
- 👨‍💻 Better collaboration in teams
- 📈 Improved scalability
- ⚡ Excellent editor support

For these reasons, TypeScript has become the preferred choice for building modern frontend and backend applications.

---
# ⚙️ How TypeScript Works

One of the most common misconceptions among beginners is that **browsers can execute TypeScript directly**.

❌ **This is not true.**

Browsers only understand **JavaScript**.

TypeScript code must first be converted (transpiled) into JavaScript before it can run in a browser or in Node.js.

The TypeScript Compiler (`tsc`) is responsible for this conversion.

---

# 🔄 TypeScript Compilation Process

The workflow of a TypeScript application is shown below:

```text
        TypeScript (.ts / .tsx)
                 │
                 ▼
        TypeScript Compiler (tsc)
                 │
                 ▼
        JavaScript (.js)
                 │
                 ▼
       Browser / Node.js Runtime
```

### Step-by-Step Process

### **Step 1 — Write TypeScript Code**

Create a TypeScript file.

```ts
let age: number = 21;

console.log(age);
```

Notice the type annotation:

```ts
: number
```

This is TypeScript-specific syntax.

---

### **Step 2 — Compile the Code**

Run the TypeScript compiler.

```bash
tsc index.ts
```

The compiler checks your code for:

- Type errors
- Syntax errors
- Invalid assignments
- Incorrect function calls

If everything is correct, it generates a JavaScript file.

---

### **Step 3 — Generated JavaScript**

The compiler removes all TypeScript-specific syntax.

TypeScript

```ts
let age: number = 21;
```

becomes

```js
let age = 21;
```

Notice that:

- `: number` disappears.
- The generated code is plain JavaScript.

---

### **Step 4 — Execute the JavaScript**

Now the browser or Node.js runs the generated JavaScript.

```bash
node index.js
```

Output

```text
21
```

---

# 🌐 Why Can't Browsers Run TypeScript?

Browsers are designed to understand **JavaScript**, not TypeScript.

For example:

```ts
let age: number = 21;
```

The browser does not recognize:

```ts
:number
```

It only understands:

```js
let age = 21;
```

Because of this, TypeScript **must always be transpiled** into JavaScript before execution.

---

# 🔍 What Does the TypeScript Compiler Do?

The TypeScript compiler (`tsc`) performs several important tasks.

### ✅ Type Checking

Detects invalid assignments.

```ts
let age: number = 20;

age = "Twenty";
```

Compiler Error

```text
Type 'string' is not assignable to type 'number'.
```

---

### ✅ Syntax Validation

Detects incorrect TypeScript syntax.

```ts
let age:number =
```

The compiler immediately reports a syntax error.

---

### ✅ JavaScript Generation

After successful compilation:

```ts
const username: string = "Basak";
```

becomes

```js
const username = "Basak";
```

---

### ✅ Better Developer Experience

The compiler works together with editors like **VS Code** to provide:

- IntelliSense
- Auto-completion
- Error highlighting
- Refactoring support
- Go to Definition
- Rename Symbol

---

# 📦 Installing TypeScript

Before writing TypeScript code, install the TypeScript compiler.

Using npm:

```bash
npm install -g typescript
```

Check the installed version:

```bash
tsc --version
```

Example output:

```text
Version 5.x.x
```

---

# 📁 Creating Your First TypeScript File

Create a file named:

```text
index.ts
```

Example:

```ts
const message: string = "Hello TypeScript";

console.log(message);
```

Compile it:

```bash
tsc index.ts
```

This generates:

```text
index.js
```

Now execute it:

```bash
node index.js
```

Output

```text
Hello TypeScript
```

---

# 📂 Typical Project Structure

A simple TypeScript project usually looks like this:

```text
TypeScript/
│
├── Day-1/
│   ├── index.ts
│   ├── index.js
│   └── README.md
│
├── node_modules/
│
├── package.json
│
├── tsconfig.json
│
└── .gitignore
```

### Folder Explanation

| File / Folder | Purpose |
|---------------|---------|
| `index.ts` | TypeScript source code |
| `index.js` | Generated JavaScript after compilation |
| `README.md` | Learning notes and documentation |
| `package.json` | Project metadata and dependencies |
| `node_modules/` | Installed npm packages |
| `tsconfig.json` | TypeScript compiler configuration |
| `.gitignore` | Files ignored by Git |

---

# ⚙️ What is `tsconfig.json`?

`tsconfig.json` is the configuration file for the TypeScript compiler.

It tells TypeScript:

- Which files to compile
- Which JavaScript version to generate
- Compiler options
- Strictness rules
- Output directory

Example:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "strict": true,
    "outDir": "./dist"
  }
}
```

As you learn more TypeScript, you'll explore many additional compiler options.

---

# 💡 Why TypeScript Doesn't Increase Runtime Performance

A common misconception is that TypeScript makes applications faster.

❌ It does not.

TypeScript only helps **during development**.

After compilation, all type information is removed.

For example:

TypeScript

```ts
let score: number = 95;
```

Generated JavaScript

```js
let score = 95;
```

Since browsers execute only JavaScript, runtime performance remains essentially the same.

The real advantage of TypeScript is:

- Better code quality
- Early error detection
- Easier maintenance
- Improved developer productivity

---

# 🚀 Advantages of TypeScript (Recap)

By using TypeScript, developers gain:

- ✅ Static Type Checking
- ✅ Better IntelliSense
- ✅ Stronger Code Safety
- ✅ Easier Refactoring
- ✅ Improved Team Collaboration
- ✅ Better Documentation Through Types
- ✅ Easier Maintenance
- ✅ Scalable Codebase
- ✅ Reduced Runtime Errors
- ✅ Better Developer Experience

These advantages make TypeScript one of the most popular choices for building modern web applications.

---

# 💻 Practical Implementation

Now that we understand the fundamentals of TypeScript, it's time to put theory into practice.

In this section, we'll explore the code written during **Day 1**, covering primitive data types and basic operations.

---

# 🔤 Primitive Types

Primitive types are the most basic data types provided by TypeScript. They define the kind of value a variable can store.

The three most commonly used primitive types are:

- `string`
- `number`
- `boolean`

### Example

```ts
const message: string = "Hello TypeScript";
const age: number = 21;
const isStudent: boolean = true;

console.log(message);
console.log(age);
console.log(isStudent);
```

### Output

```text
Hello TypeScript
21
true
```

---

## 📖 Explanation

### `string`

The `string` type is used to store textual data.

```ts
const language: string = "TypeScript";
```

Valid values:

```ts
const city: string = "Bhubaneswar";
const country: string = "India";
```

Invalid assignment:

```ts
const city: string = 100;
```

Compiler Error

```text
Type 'number' is not assignable to type 'string'.
```

---

### `number`

The `number` type stores both integer and floating-point values.

```ts
const age: number = 21;
const percentage: number = 89.5;
const temperature: number = -5;
```

Unlike some programming languages, TypeScript uses a single `number` type for all numeric values.

Invalid assignment:

```ts
const marks: number = "95";
```

Compiler Error

```text
Type 'string' is not assignable to type 'number'.
```

---

### `boolean`

A boolean variable can hold only two values:

- `true`
- `false`

Example:

```ts
const isLoggedIn: boolean = true;
const hasPermission: boolean = false;
```

Boolean values are commonly used in:

- Conditions
- Authentication
- Authorization
- Feature flags
- Form validation

Invalid assignment:

```ts
const isAdmin: boolean = "true";
```

Compiler Error

```text
Type 'string' is not assignable to type 'boolean'.
```

---

# 🎯 Why Explicit Type Annotations?

Although TypeScript can often infer types automatically, explicitly declaring them while learning improves readability and helps you better understand the language.

Example:

```ts
const age: number = 21;
```

Instead of:

```ts
const age = 21;
```

Both are valid, but the first version clearly communicates the expected data type.

As you become more comfortable with TypeScript, you'll rely more on **type inference** where appropriate.

---

# 🧠 Type Inference

TypeScript is smart enough to infer the type of many variables without explicit annotations.

Example:

```ts
const name = "Basak";
```

TypeScript automatically understands:

```ts
const name: string = "Basak";
```

Similarly,

```ts
const score = 95;
```

is inferred as:

```ts
const score: number = 95;
```

and

```ts
const isReady = true;
```

is inferred as:

```ts
const isReady: boolean = true;
```

> **Best Practice:** Use explicit types while learning, and rely on type inference when it improves readability without reducing clarity.

---

# ➕ String Concatenation

TypeScript follows JavaScript's behavior for string concatenation.

### Example

```ts
const firstName: string = "Rahul";
const score: number = 5;

console.log(firstName + score);
```

### Output

```text
Rahul5
```

---

## 📖 Explanation

When one operand is a string, JavaScript automatically converts the other operand into a string before concatenation.

Internally, the expression behaves like:

```text
"Rahul" + "5"
```

Result:

```text
Rahul5
```

---

## ❌ Invalid Arithmetic Operation

Attempting arithmetic between a string and a number is not allowed.

Example:

```ts
console.log(firstName - score);
```

Compiler Error

```text
The left-hand side of an arithmetic operation must be of type 'number'.
```

---

# 💡 Template Literals (Recommended)

Instead of concatenation, TypeScript developers usually prefer **template literals** because they are cleaner and easier to read.

Instead of:

```ts
console.log(firstName + " scored " + score);
```

Use:

```ts
console.log(`${firstName} scored ${score}`);
```

### Output

```text
Rahul scored 5
```

Template literals improve readability, especially when working with multiple variables.

---

# 📌 Key Takeaways

- Primitive types are the building blocks of TypeScript.
- `string` stores text values.
- `number` stores numeric values.
- `boolean` stores `true` or `false`.
- TypeScript prevents assigning incompatible data types.
- Type inference automatically detects variable types in many cases.
- String concatenation behaves exactly like JavaScript.
- Template literals are generally preferred over traditional concatenation because they produce cleaner and more readable code.

---

# 📦 Arrays

An **Array** is a data structure used to store multiple values of the **same data type** in a single variable.

Instead of creating multiple variables for similar data, we can group them into an array.

### Syntax

```ts
let arrayName: dataType[] = [value1, value2, value3];
```

### Example

```ts
const numbers: number[] = [1, 2, 3, 4, 5];

numbers.push(6);

console.log(numbers);
```

### Output

```text
[1, 2, 3, 4, 5, 6]
```

---

# 📖 Understanding the Code

Let's break it down:

```ts
const numbers: number[] = [1, 2, 3, 4, 5];
```

Here,

- `const` → The variable reference cannot be reassigned.
- `number[]` → This array can only store numbers.
- `[1, 2, 3, 4, 5]` → Initial values of the array.

Even though the array is declared using `const`, we can still modify its contents.

Example:

```ts
numbers.push(6);
```

This is valid because we're modifying the array, not reassigning it.

However,

```ts
numbers = [10, 20];
```

is **not allowed** because `const` variables cannot be reassigned.

---

# ➕ Adding Elements

We can use the `push()` method to add new elements at the end of an array.

Example:

```ts
numbers.push(6);
```

Result

```text
[1, 2, 3, 4, 5, 6]
```

Since `6` is a number, TypeScript accepts it.

---

# ❌ Invalid Example

```ts
numbers.push("Rahul");
```

Compiler Error

```text
Argument of type 'string' is not assignable to parameter of type 'number'.
```

Why?

Because this array is declared as:

```ts
number[]
```

It only accepts numeric values.

---

# 📚 Other Ways to Declare Arrays

### Method 1 (Recommended)

```ts
const marks: number[] = [90, 85, 78];
```

---

### Method 2 (Generic Syntax)

```ts
const marks: Array<number> = [90, 85, 78];
```

Both are exactly the same.

Most developers prefer:

```ts
number[]
```

because it is shorter and easier to read.

---

# 🌍 Real-World Examples of Arrays

### Student Marks

```ts
const marks: number[] = [90, 85, 78, 95];
```

---

### Product Names

```ts
const products: string[] = [
    "Laptop",
    "Mouse",
    "Keyboard"
];
```

---

### Boolean Values

```ts
const permissions: boolean[] = [
    true,
    false,
    true
];
```

---

### Mixed Types?

```ts
const data = [1, "Rahul"];
```

This is possible in JavaScript, but in TypeScript it's better to define a proper type or use a tuple when the structure is fixed.

---

# 💡 Common Array Methods

Some commonly used array methods include:

```ts
numbers.push(10);
```

Adds an element to the end.

---

```ts
numbers.pop();
```

Removes the last element.

---

```ts
numbers.length;
```

Returns the total number of elements.

---

```ts
numbers.includes(4);
```

Checks whether an element exists.

---

```ts
numbers.indexOf(3);
```

Returns the index of an element.

---

```ts
numbers.sort();
```

Sorts the array.

---

```ts
numbers.reverse();
```

Reverses the array.

---

# 🎯 Best Practices for Arrays

✅ Store only one type of data in an array whenever possible.

✅ Use meaningful variable names.

```ts
const studentMarks: number[] = [];
```

instead of

```ts
const arr = [];
```

✅ Prefer `number[]` syntax over `Array<number>` for readability.

---

# 📌 Tuples

A **Tuple** is a special type of array where:

- The number of elements is fixed.
- Each position has a predefined type.
- The order of elements matters.

Unlike normal arrays, tuples provide more control over the structure of the data.

---

# ✅ Syntax

```ts
let tupleName: [type1, type2];
```

---

# Example

```ts
const employee: [string, number] = ["Rahul", 25];

console.log(employee);
```

### Output

```text
["Rahul", 25]
```

---

# 📖 Understanding the Tuple

```ts
const employee: [string, number] = [
    "Rahul",
    25
];
```

Here,

Position 0

```text
string
```

Position 1

```text
number
```

This means:

```ts
["Rahul", 25]
```

✅ Valid

---

```ts
["Rahul", "25"]
```

❌ Invalid

Because the second value should be a number.

Compiler Error

```text
Type 'string' is not assignable to type 'number'.
```

---

# 🌍 Real-World Examples of Tuples

## Employee

```ts
const employee: [string, number] = [
    "Rahul",
    25
];
```

---

## Coordinates

```ts
const location: [number, number] = [
    22.57,
    88.36
];
```

Latitude and Longitude.

---

## Login Response

```ts
const loginStatus: [boolean, string] = [
    true,
    "Login Successful"
];
```

---

## Product Information

```ts
const product: [number, string] = [
    101,
    "Keyboard"
];
```

---

# 📊 Array vs Tuple

| Array | Tuple |
|-------|-------|
| Stores multiple values | Stores a fixed structure |
| Same data type | Different data types allowed |
| Flexible size | Fixed size |
| Order usually doesn't matter | Order is important |
| Used for collections | Used for structured data |

---

# 🤔 When Should You Use a Tuple?

Use tuples when:

- The number of values is fixed.
- Each value has a specific meaning.
- The order of values is important.

Examples:

- Coordinates `(latitude, longitude)`
- User ID and Username
- API Responses
- Status Code and Message
- Employee Name and Age

---

# ⚠️ Common Mistakes

### Mixing Data Types in Arrays

```ts
const numbers: number[] = [1, 2, "Three"];
```

❌ Invalid

---

### Wrong Tuple Order

```ts
const employee: [string, number] = [25, "Rahul"];
```

❌ Invalid

The order must match the declared tuple type.

---

### Assuming Arrays and Tuples Are the Same

Arrays and tuples may look similar, but they serve different purposes.

Use:

- **Arrays** for collections of similar data.
- **Tuples** for fixed, structured data.

---

# 📝 Key Takeaways

- Arrays store multiple values of the same type.
- `number[]` is the most common syntax for numeric arrays.
- TypeScript prevents inserting incorrect data types into arrays.
- Arrays can grow and shrink dynamically.
- Tuples define both the type and order of elements.
- Tuples are ideal for representing structured data with a fixed format.
- Understanding the difference between arrays and tuples helps you write safer and more predictable TypeScript code.

---

# 🚫 Void

In TypeScript, `void` represents the **absence of a return value**.

It is primarily used as the return type of functions that perform an action but **do not return any value**.

---

## ✅ Syntax

```ts
function functionName(): void {
    // Function body
}
```

---

## Example

```ts
function greet(): void {
    console.log("Namaste Duniya");
}

greet();
```

### Output

```text
Namaste Duniya
```

---

# 📖 Understanding the Code

```ts
function greet(): void {
    console.log("Namaste Duniya");
}
```

Here,

- `function greet()` → Declares a function named `greet`.
- `: void` → Indicates that the function does **not return any value**.
- `console.log()` → Prints the message to the console.

Calling the function:

```ts
greet();
```

prints:

```text
Namaste Duniya
```

---

# ✅ Functions That Return a Value

If a function returns something, use the appropriate return type.

Example:

```ts
function add(a: number, b: number): number {
    return a + b;
}
```

Here, the return type is:

```ts
number
```

because the function returns a numeric value.

---

# ❌ Invalid Example

```ts
function greet(): void {
    return "Hello";
}
```

Compiler Error

```text
Type 'string' is not assignable to type 'void'.
```

A `void` function cannot return a meaningful value.

---

# 🌍 Real-World Use Cases

Functions that commonly use `void`:

- Printing messages
- Logging information
- Updating the UI
- Sending notifications
- Writing to a file
- Triggering events

Example:

```ts
function showLoading(): void {
    console.log("Loading...");
}
```

---

# ❓ Unknown

The `unknown` type represents a value whose type is **not known yet**.

It is similar to `any`, but much safer because TypeScript **requires type checking before the value can be used**.

---

## Example

```ts
let value: unknown = "Hello TypeScript";

value = true;
value = "Learning TypeScript";
```

Here, the variable stores different types of values.

However, before using it, we must check its type.

---

## Safe Type Checking

```ts
if (typeof value === "string") {
    console.log(value.toUpperCase());
}
```

### Output

```text
LEARNING TYPESCRIPT
```

---

# 📖 Why Type Checking is Required

Consider the following:

```ts
let value: unknown = "Hello";
```

Trying to do this:

```ts
value.toUpperCase();
```

results in a compiler error because TypeScript doesn't know whether `value` is actually a string.

Instead, perform a type check:

```ts
if (typeof value === "string") {
    console.log(value.toUpperCase());
}
```

Now TypeScript understands that `value` is a string inside the `if` block.

---

# ❌ Invalid Example

```ts
let value: unknown = "Hello";

console.log(value.toUpperCase());
```

Compiler Error

```text
Object is of type 'unknown'.
```

---

# 🌍 Real-World Use Cases

The `unknown` type is useful when:

- Handling API responses
- Parsing JSON
- Accepting user input
- Working with third-party libraries
- Writing reusable utility functions

Example:

```ts
function printValue(data: unknown): void {
    if (typeof data === "string") {
        console.log(data.toUpperCase());
    }
}
```

---

# ⚠️ Any

The `any` type disables TypeScript's type checking.

A variable of type `any` can store any value, and TypeScript will not perform any safety checks.

---

## Example

```ts
let anything: any = 10;

anything = "Hello";
anything = true;
anything = [1, 2, 3];

console.log(anything);
```

### Output

```text
[1, 2, 3]
```

---

# 📖 Understanding `any`

A variable of type `any` can change its type freely.

```ts
let anything: any = 10;

anything = "Hello";
anything = false;
anything = {};
anything = [];
```

Everything is accepted.

This flexibility comes at the cost of type safety.

---

# ❌ The Problem with `any`

Consider this example:

```ts
let value: any = "Hello";

console.log(value.toUpperCase());
```

Works correctly.

Later:

```ts
value = 100;

console.log(value.toUpperCase());
```

TypeScript reports **no compile-time error**, but at runtime the application crashes because numbers don't have a `toUpperCase()` method.

This is exactly what TypeScript is designed to prevent.

---

# 🌍 When Should You Use `any`?

Use `any` only when absolutely necessary, such as:

- Migrating a JavaScript project to TypeScript
- Working with legacy code
- Using third-party libraries without type definitions
- Temporary placeholders during development

Avoid using `any` in production code whenever possible.

---

# 📊 `any` vs `unknown`

| `any` | `unknown` |
|-------|-----------|
| Disables type checking | Maintains type safety |
| Can access properties directly | Requires type checking first |
| Less safe | Much safer |
| Can lead to runtime errors | Prevents many runtime errors |
| Use only when necessary | Preferred in most situations |

---

# 💡 Best Practices

✅ Use `void` for functions that don't return a value.

```ts
function greet(): void {}
```

---

✅ Prefer `unknown` over `any`.

```ts
let data: unknown;
```

instead of

```ts
let data: any;
```

---

✅ Always perform type narrowing when working with `unknown`.

```ts
if (typeof data === "string") {
    console.log(data.toUpperCase());
}
```

---

❌ Avoid excessive use of `any`.

Using `any` everywhere removes most of the benefits of TypeScript.

---

# 📝 Key Takeaways

- `void` represents the absence of a return value.
- `unknown` is a safe alternative to `any`.
- `unknown` requires type checking before use.
- `any` disables type safety and should be used sparingly.
- Prefer `unknown` whenever the data type is uncertain.
- Strong typing helps catch errors during development instead of runtime.

---

# 🏷️ Type Alias

As applications grow larger, repeatedly writing the same object structure becomes difficult to maintain.

TypeScript solves this problem using **Type Aliases**.

A **Type Alias** allows us to create our own custom data type and reuse it throughout the application.

Instead of defining the same object structure multiple times, we define it once and reuse it wherever needed.

---

## ✅ Syntax

```ts
type TypeName = {
    property1: type;
    property2: type;
};
```

---

## Example

```ts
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
```

### Output

```text
{
  name: "Ravi",
  age: 25,
  isAdmin: true
}
```

---

# 📖 Understanding the Code

First, we create a custom type.

```ts
type User = {
    name: string;
    age: number;
    isAdmin: boolean;
};
```

This tells TypeScript that every `User` object must contain:

| Property | Type |
|----------|------|
| `name` | `string` |
| `age` | `number` |
| `isAdmin` | `boolean` |

Now whenever we create a user object, we simply write:

```ts
const user: User = {
    name: "Ravi",
    age: 25,
    isAdmin: true,
};
```

Instead of rewriting the object structure every time.

---

# ❌ Invalid Example

```ts
const user: User = {
    name: "Ravi",
    age: "25",
    isAdmin: true,
};
```

Compiler Error

```text
Type 'string' is not assignable to type 'number'.
```

TypeScript immediately detects the incorrect data type.

---

# 🌍 Real-World Use Cases

Type aliases are commonly used for:

## User Object

```ts
type User = {
    id: number;
    name: string;
    email: string;
};
```

---

## Product

```ts
type Product = {
    id: number;
    title: string;
    price: number;
};
```

---

## API Response

```ts
type ApiResponse = {
    success: boolean;
    message: string;
};
```

---

## Employee

```ts
type Employee = {
    name: string;
    department: string;
    salary: number;
};
```

---

# 💡 Why Use Type Aliases?

Without a type alias:

```ts
const user1: {
    name: string;
    age: number;
    isAdmin: boolean;
} = {
    name: "Rahul",
    age: 22,
    isAdmin: false,
};
```

Now imagine writing this structure 100 times.

Instead:

```ts
type User = {
    name: string;
    age: number;
    isAdmin: boolean;
};
```

Now simply use:

```ts
const user: User = { ... };
```

Cleaner.

Reusable.

Easy to maintain.

---

# 🔧 Functions with Custom Types

One of the biggest advantages of TypeScript is that functions can accept custom types.

Instead of passing multiple individual parameters, we can pass a single strongly typed object.

---

## Example

```ts
function getUserInfo(user: User): void {
    console.log(`
Name     : ${user.name}
Age      : ${user.age}
Role     : ${user.isAdmin ? "Admin" : "User"}
`);
}

getUserInfo(user);
```

### Output

```text
Name     : Ravi
Age      : 25
Role     : Admin
```

---

# 📖 Understanding the Function

Function Declaration

```ts
function getUserInfo(user: User): void
```

Here,

- `user` → Function parameter
- `User` → Custom type
- `void` → Function does not return any value

Inside the function:

```ts
user.name
user.age
user.isAdmin
```

TypeScript already knows the type of every property.

This provides:

- Auto-completion
- Error detection
- Better readability

---

# ❌ Invalid Function Call

```ts
getUserInfo({
    name: "Rahul",
    age: "25",
    isAdmin: true
});
```

Compiler Error

```text
Type 'string' is not assignable to type 'number'.
```

The compiler prevents incorrect data from reaching the function.

---

# 🌍 Why This Is Better

Instead of writing:

```ts
function createUser(
    name: string,
    age: number,
    isAdmin: boolean
) {}
```

We simply write:

```ts
function createUser(user: User) {}
```

Benefits:

- Cleaner code
- Easier maintenance
- Better scalability
- Improved readability
- Reusable types

---

# 💥 Never

The `never` type represents values that **never occur**.

A function returning `never` **never completes successfully**.

It either:

- Throws an error
- Runs forever (infinite loop)

---

## Example

```ts
function throwError(message: string): never {
    throw new Error(message);
}
```

---

# 📖 Understanding the Code

```ts
function throwError(message: string): never
```

The function always throws an exception.

Because execution stops immediately,

the function never reaches the end.

Therefore its return type is:

```ts
never
```

---

# Example

```ts
throwError("Something went wrong!");
```

Output

```text
Error: Something went wrong!
```

The program terminates immediately.

---

# Another Example

Infinite Loop

```ts
function infiniteLoop(): never {
    while (true) {}
}
```

Since the loop never ends,

the function never returns.

---

# ❌ Never vs Void

Many beginners confuse these two.

| `void` | `never` |
|---------|----------|
| Function finishes normally | Function never finishes |
| Returns nothing | Never returns |
| Used for logging or printing | Used for errors or infinite loops |

Example

```ts
function greet(): void {
    console.log("Hello");
}
```

---

```ts
function crash(): never {
    throw new Error("Crash");
}
```

---

# 💡 Best Practices

✅ Use **Type Aliases** for reusable object structures.

---

✅ Pass custom types into functions instead of multiple parameters.

---

✅ Use `never` only when a function truly never returns.

---

✅ Keep object definitions centralized for better maintainability.

---

❌ Don't duplicate the same object structure repeatedly.

---

# 🎯 What I Learned Today

By completing today's code, I learned how to:

- Create strongly typed variables.
- Work with primitive types.
- Store collections using arrays.
- Define fixed structures with tuples.
- Create reusable custom types using `type`.
- Pass typed objects into functions.
- Understand the difference between `void` and `never`.
- Write safer and more maintainable TypeScript code.

---

# 📝 Key Takeaways

- Type aliases help eliminate repeated code.
- Strongly typed functions improve readability and reliability.
- `void` means a function doesn't return a value.
- `never` means a function never successfully completes.
- Custom types make large applications easier to maintain.
- TypeScript's type system catches many errors before the application runs.

# 📊 Type Comparison Cheat Sheet

During Day 1, we explored several important TypeScript types. Here's a quick comparison to help reinforce the concepts.

| Type | Purpose | Example | Can Store Multiple Types? | Type Safe? |
|------|---------|---------|---------------------------|------------|
| `string` | Stores text | `"Hello"` | ❌ | ✅ |
| `number` | Stores numeric values | `21`, `3.14` | ❌ | ✅ |
| `boolean` | Stores `true` or `false` | `true` | ❌ | ✅ |
| `number[]` | Stores multiple numbers | `[1,2,3]` | ❌ | ✅ |
| `tuple` | Fixed structure with different types | `["Rahul", 25]` | ✅ | ✅ |
| `void` | Function returns nothing | `function greet(): void {}` | ❌ | ✅ |
| `unknown` | Type is unknown until checked | `let value: unknown` | ✅ | ✅ |
| `any` | Disables type checking | `let value: any` | ✅ | ❌ |
| `type` | Creates reusable custom types | `type User = {}` | N/A | ✅ |
| `never` | Function never returns | `throw new Error()` | ❌ | ✅ |

---

# ⚖️ `any` vs `unknown`

Both `any` and `unknown` can store values of any type, but they behave very differently.

| `any` | `unknown` |
|-------|-----------|
| Disables type checking | Maintains type safety |
| Can access properties directly | Requires type checking |
| Can cause runtime errors | Prevents many runtime errors |
| Use only when necessary | Preferred whenever the type is uncertain |

### Example

```ts
let value: any = "Hello";
console.log(value.toUpperCase()); // ✅

value = 100;
console.log(value.toUpperCase()); // ❌ Runtime Error
```

Using `unknown`:

```ts
let value: unknown = "Hello";

if (typeof value === "string") {
    console.log(value.toUpperCase());
}
```

This approach is much safer because TypeScript forces us to verify the type first.

---

# ⚖️ `void` vs `never`

These two return types are often confused by beginners.

| `void` | `never` |
|---------|----------|
| Function completes normally | Function never completes |
| Returns nothing | Never returns |
| Used for logging or side effects | Used for errors or infinite loops |

Example:

```ts
function greet(): void {
    console.log("Hello");
}
```

```ts
function throwError(message: string): never {
    throw new Error(message);
}
```

---

# 💡 Best Practices

As I continue learning TypeScript, these are the practices I aim to follow:

- ✅ Prefer explicit types while learning.
- ✅ Use meaningful variable and function names.
- ✅ Prefer `unknown` over `any`.
- ✅ Create reusable object structures using `type`.
- ✅ Keep functions small and focused.
- ✅ Use tuples only when the structure is fixed.
- ✅ Let TypeScript help catch errors early.
- ✅ Write clean, readable, and maintainable code.

---

# ❌ Common Beginner Mistakes

### 1. Overusing `any`

```ts
let data: any;
```

Avoid using `any` unless absolutely necessary.

---

### 2. Ignoring Compiler Errors

Compiler errors are there to help you.

Always understand **why** an error occurs before fixing it.

---

### 3. Mixing Data Types

```ts
const marks: number[] = [90, 95, "100"];
```

❌ Invalid

Keep arrays strongly typed.

---

### 4. Forgetting Type Checking with `unknown`

```ts
let value: unknown = "Hello";

console.log(value.toUpperCase());
```

❌ Invalid

Always perform type narrowing first.

---

### 5. Repeating Object Structures

Instead of writing the same object shape multiple times, create a reusable type.

```ts
type User = {
    name: string;
    age: number;
};
```

---

# 🎯 Interview Questions

## 1. What is TypeScript?

**Answer:**

TypeScript is an open-source, statically typed superset of JavaScript developed by Microsoft. It adds features like static typing, interfaces, generics, and better tooling while compiling into plain JavaScript.

---

## 2. Is every JavaScript program valid TypeScript?

✅ Yes.

Every valid JavaScript program is also valid TypeScript because TypeScript is a superset of JavaScript.

---

## 3. Can browsers execute TypeScript directly?

❌ No.

Browsers understand only JavaScript.

TypeScript must first be transpiled into JavaScript using the TypeScript compiler (`tsc`).

---

## 4. What is Static Typing?

Static typing means the type of a variable is known during development, allowing the compiler to catch type-related errors before the program runs.

---

## 5. What is the difference between `any` and `unknown`?

- `any` disables type checking.
- `unknown` requires type checking before use and is therefore safer.

---

## 6. What is a Tuple?

A tuple is a fixed-length array where each position has a predefined type.

Example:

```ts
const employee: [string, number] = ["Rahul", 25];
```

---

## 7. What is a Type Alias?

A Type Alias lets you create reusable custom types.

Example:

```ts
type User = {
    name: string;
    age: number;
};
```

---

## 8. What is the purpose of the `never` type?

The `never` type represents values that never occur.

It is used for functions that always throw an error or never finish execution.

---

# 📂 Folder Structure

```text
TypeScript/
│
├── Day-1/
│   ├── README.md
│   ├── index.ts
│   └── index.js
│
├── package.json
├── tsconfig.json
└── .gitignore
```

---

# 📚 Resources

### 📖 Official Documentation

- https://www.typescriptlang.org/docs/

### 📦 TypeScript Playground

- https://www.typescriptlang.org/play

### 🎥 Day 1 Lecture

- https://drive.google.com/file/d/1eCXVzyIDxoMmCIIHkuQzAufWMDnJfgkN/view

---

# 📝 Day 1 Summary

Today marked the beginning of my TypeScript journey.

I learned why TypeScript was created, how it improves JavaScript with static typing, and how the TypeScript compiler helps detect errors before execution.

Through hands-on coding, I explored:

- Primitive Types
- Arrays
- Tuples
- `void`
- `unknown`
- `any`
- Type Aliases
- Strongly Typed Functions
- `never`

I also understood how TypeScript improves code quality, maintainability, readability, and developer productivity.

This foundation will help me build scalable and reliable applications as I continue learning TypeScript.

---

# 🚀 What's Next?

In **Day 2**, I'll continue exploring more advanced TypeScript concepts such as:

- Type Inference
- Union Types
- Literal Types
- Optional Properties
- Interfaces
- Enums
- Objects in Depth
- Functions in TypeScript
- Type Narrowing

---

# 🌟 Connect With Me

If you're also learning **TypeScript**, **Web Development**, or **Data Structures & Algorithms**, feel free to connect and learn together!

- 💼 LinkedIn
- 🐙 GitHub
- 🐦 X (Twitter)

Let's grow together, one commit at a time. 🚀

---

<div align="center">

### ⭐ If you found this repository helpful, consider giving it a star!

**Happy Coding! 🚀**

Made with ❤️ while learning TypeScript.

</div>
