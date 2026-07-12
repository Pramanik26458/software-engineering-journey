# 🚀 TypeScript - Day 1

# What is TypeScript?

TypeScript is a **superset of JavaScript** developed by **Microsoft**.

A **superset** means it contains everything JavaScript has, plus additional features.

The biggest feature TypeScript adds is **Static Typing**.

Because of static typing, TypeScript can detect many errors **while you're writing code**, instead of waiting until your program runs.

> **Important:** Every valid JavaScript program is also a valid TypeScript program.

---

# Why was TypeScript Created?

Imagine you're building a real-world project like **Moodify**.

You create a simple function.

```js
function add(a, b) {
    return a + b;
}
```

Everything works.

```js
add(10, 20);
```

Output

```
30
```

But later, another developer accidentally writes

```js
add("10", 20);
```

Output

```
1020
```

Why?

Because JavaScript sees one string and performs **string concatenation**.

Instead of

```
10 + 20 = 30
```

it becomes

```
"10" + "20" = "1020"
```

JavaScript doesn't complain.

The bug is only discovered **after the program runs**.

---

Now let's write the same function in TypeScript.

```ts
function add(a: number, b: number) {
    return a + b;
}

add("10", 20);
```

Immediately, TypeScript reports

```
Argument of type 'string' is not assignable to parameter of type 'number'.
```

The program doesn't even compile.

The mistake is caught before deployment.

This is exactly why TypeScript exists.

---

# What Problem Does TypeScript Solve?

Large JavaScript applications often contain thousands of files and millions of lines of code.

Imagine a team of 50 developers working on the same project.

Someone changes

```js
user.age
```

to

```js
user.userAge
```

Now hundreds of files may break.

In JavaScript, you'll often discover these problems only while testing or after deployment.

TypeScript immediately tells you every place that still uses the old property.

This saves hours of debugging.

---

# JavaScript vs TypeScript

| JavaScript | TypeScript |
|------------|------------|
| Dynamically Typed | Statically Typed |
| Errors at Runtime | Errors During Development |
| Weak Type Checking | Strong Type Checking |
| Directly Executed | Compiled to JavaScript |
| Easier for Small Projects | Better for Large Projects |

---

# Dynamic Typing

JavaScript decides the type while the program is running.

```js
let score = 95;

score = "Ninety Five";
score = true;
score = [];
```

All of this is valid JavaScript.

Sometimes this flexibility is useful.

Sometimes it creates bugs.

---

# Static Typing

TypeScript knows the type before the program starts.

```ts
let score: number = 95;
```

Now

```ts
score = "Ninety Five";
```

produces

```
Type 'string' is not assignable to type 'number'.
```

---

# How TypeScript Works

```
TypeScript (.ts)
        │
        ▼
 TypeScript Compiler (tsc)
        │
        ▼
 JavaScript (.js)
        │
        ▼
 Browser / Node.js
```

Browsers **cannot understand TypeScript**.

They only understand JavaScript.

Therefore, TypeScript must first be **transpiled** (converted) into JavaScript.

---

# Why Can't Browsers Run TypeScript?

Browsers only know JavaScript.

If you write

```ts
let age: number = 20;
```

the browser doesn't know what `: number` means.

The TypeScript compiler removes all type information and generates plain JavaScript.

TypeScript

```ts
let age: number = 20;
```

becomes

```js
let age = 20;
```

This JavaScript is what the browser actually executes.

---

# Static Typing Example

JavaScript

```js
let age = 21;

age = "Twenty One";
```

No error.

---

TypeScript

```ts
let age: number = 21;

age = "Twenty One";
```

Compiler

```
Type 'string' is not assignable to type 'number'.
```

---

# Advantages of TypeScript

## 1. Detects Bugs Early

```ts
function square(n: number) {
    return n * n;
}

square("5");
```

Compiler immediately reports an error.

---

## 2. Better Autocomplete

```ts
const user = {
    name: "Basak",
    age: 21
};
```

Your editor already knows

- name
- age

and suggests them automatically.

---

## 3. Easier Refactoring

Suppose you rename

```ts
user.name
```

to

```ts
user.fullName
```

TypeScript immediately tells you every place that still uses `name`.

---

## 4. Better Team Collaboration

When multiple developers work together, types act as documentation.

Instead of guessing what a function expects,

```ts
function login(user)
```

you immediately know

```ts
function login(user: User)
```

which makes the code much easier to understand.

---

## 5. Better Maintainability

Projects grow over time.

A project that starts with 500 lines of code may eventually have 500,000 lines.

TypeScript makes large applications much easier to maintain and scale.

---

# Popular Projects Built with TypeScript

- Angular
- Visual Studio Code
- Deno
- NestJS
- Microsoft Teams
- Slack (parts of the frontend)
- Many React and Node.js applications

---

# Interview Questions

### What is TypeScript?

TypeScript is a statically typed superset of JavaScript developed by Microsoft that compiles into JavaScript.

---

### Is every JavaScript program valid TypeScript?

✅ Yes.

---

### Can browsers execute TypeScript?

❌ No.

TypeScript must first be transpiled into JavaScript.

---

### Why do companies prefer TypeScript?

- Better maintainability
- Fewer runtime bugs
- Excellent IDE support
- Easier refactoring
- Improved collaboration in large teams

---

# Summary

- TypeScript extends JavaScript.
- It introduces Static Typing.
- It catches errors before execution.
- It compiles into JavaScript.
- It is ideal for medium and large-scale applications.
- It improves code quality, readability, and maintainability.

LINK-[text](https://drive.google.com/file/d/1eCXVzyIDxoMmCIIHkuQzAufWMDnJfgkN/view)