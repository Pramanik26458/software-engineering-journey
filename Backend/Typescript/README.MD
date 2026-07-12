# 📘 TypeScript Handbook

> A complete TypeScript learning guide from basics to advanced concepts.

**Author:** Basak Pramanik

---

# 📚 Table of Contents

1. Why TypeScript?
2. Prerequisites
3. Project Setup
4. Understanding Project Structure
5. package.json
6. tsconfig.json
7. Running TypeScript
8. What is TypeScript?
9. How TypeScript Works
10. JavaScript vs TypeScript
11. Static Typing vs Dynamic Typing
12. Primitive Types
13. Arrays
14. Tuples
15. Functions
16. Type Aliases
17. Interfaces
18. Classes
19. Generics
20. Utility Types
21. Express + TypeScript
22. Best Practices
23. Interview Questions

---

# 🤔 Why Should We Learn TypeScript?

Imagine you're building a small project.

Initially, everything works perfectly.

```
Project Size
│
├── 5 Files
├── 500 Lines of Code
└── Single Developer
```

Now imagine after six months...

```
Project Size
│
├── 300 Files
├── 50,000+ Lines of Code
├── 8 Developers
└── Production Application
```

Now suppose one developer accidentally changes

```js
user.name
```

to

```js
user.fullName
```

Hundreds of files may now contain bugs.

Finding those bugs manually is difficult.

This is exactly why TypeScript was created.

TypeScript helps developers detect these mistakes **before the application runs.**

Instead of finding bugs during testing or after deployment, TypeScript finds them while you're writing code.

That is why almost every modern large-scale JavaScript application uses TypeScript.

---

# 📋 Prerequisites

Before learning TypeScript, make sure you have the following installed.

## 1. Node.js

Check if Node.js is installed.

```bash
node -v
```

Example

```bash
v24.2.0
```

Node.js is required because TypeScript is distributed as an npm package.

---

## 2. npm

Check npm version.

```bash
npm -v
```

Example

```bash
11.4.2
```

npm (Node Package Manager) is automatically installed with Node.js.

It is used to install TypeScript and other packages.

---

# 🚀 Creating Your First TypeScript Project

## Step 1 — Create Project

```bash
mkdir typescript-learning
cd typescript-learning
```

---

## Step 2 — Initialize npm

```bash
npm init -y
```

This creates

```
package.json
```

The `package.json` file stores

- Project Name
- Version
- Dependencies
- Scripts
- Metadata

Think of it as the **identity card** of your project.

---

## Step 3 — Install TypeScript

```bash
npm install -D typescript
```

Why?

TypeScript is **not built into Node.js**.

We install it as a **development dependency** because it is only required during development.

---

## Step 4 — Install Node Type Definitions

```bash
npm install -D @types/node
```

Why?

Node.js is written in JavaScript.

TypeScript needs type definitions for Node APIs like

- console
- process
- fs
- path
- http

Without this package, TypeScript cannot understand many Node.js features properly.

---

## Step 5 — Install TSX

```bash
npm install -D tsx
```

Why do we need TSX?

Normally, we would write code and then execute

```bash
npm run build
npm start
```

every single time.

That becomes repetitive.

TSX watches our files and automatically

- Compiles TypeScript
- Runs the application
- Restarts after every save

So while developing, we simply run

```bash
npm run dev
```

and continue coding.

---

## Step 6 — Initialize TypeScript

```bash
npx tsc --init
```

This creates

```
tsconfig.json
```

The `tsconfig.json` file tells the TypeScript compiler **how your project should be compiled.**

It is one of the most important files in every TypeScript project.

---

## Step 7 — Configure tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",

    "rootDir": "./src",
    "outDir": "./dist",

    "strict": true,

    "types": ["node"],

    "sourceMap": true,
    "skipLibCheck": true
  },

  "include": ["src/**/*"]
}
```

### Understanding Each Option

| Property | Purpose |
|----------|---------|
| target | JavaScript version to generate |
| module | Module system used by Node.js |
| moduleResolution | Resolves module imports |
| rootDir | Folder containing TypeScript files |
| outDir | Folder containing compiled JavaScript |
| strict | Enables strict type checking |
| types | Loads Node.js type definitions |
| sourceMap | Helps during debugging |
| skipLibCheck | Faster compilation |

---

## Step 8 — Create Folder Structure

```
typescript-learning/
│
├── src/
│   └── index.ts
│
├── dist/
│
├── node_modules/
│
├── package.json
├── package-lock.json
├── tsconfig.json
└── NOTES.md
```

---

## Step 9 — Update package.json

```json
"scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
}
```

---

## Step 10 — Write Your First Program

```ts
const message: string = "Hello TypeScript";

console.log(message);
```

---

## Step 11 — Run the Project

```bash
npm run dev
```

Output

```
Hello TypeScript
```

🎉 Congratulations!

Your TypeScript development environment is now ready.

---

# 🛠 Development Workflow

```
Create Project
      │
      ▼
npm init -y
      │
      ▼
Install Dependencies
      │
      ▼
Configure TypeScript
      │
      ▼
Write Code
      │
      ▼
Ctrl + S
      │
      ▼
TSX Watches File
      │
      ▼
Compiles Automatically
      │
      ▼
Runs Automatically
```

---

# ✅ Next Chapter

Now that our development environment is ready, let's understand **What TypeScript is, why it was created, and how it works internally.**