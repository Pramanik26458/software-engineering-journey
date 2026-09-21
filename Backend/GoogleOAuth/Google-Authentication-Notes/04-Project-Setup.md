# 🔐 Chapter 4 - Project Setup & Passport.js Implementation
# Part 1 - Project Initialization & Installing Dependencies

> **"Before implementing Google Authentication, we need to build a strong project foundation."**

In this chapter, we'll create a Node.js project from scratch, install all the required packages, and understand why each package is needed.

---

# 📖 Table of Contents

- Learning Objectives
- Prerequisites
- What We Are Building
- Creating a Node.js Project
- Understanding `package.json`
- Installing Dependencies
- Why Each Package is Needed
- Creating the Project Structure
- Running the Server
- Common Mistakes
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you will be able to:

- Create a new Node.js project.
- Understand the purpose of `package.json`.
- Install the required dependencies.
- Explain why each package is used.
- Organize your project structure.

---

# 🛠 Prerequisites

Before starting, make sure you have:

- Node.js installed
- npm installed
- VS Code
- A Google Cloud Project (from Chapter 3)
- Client ID
- Client Secret

Check your installation:

```bash
node -v
npm -v
```

Example:

```bash
v22.15.0
10.9.2
```

---

# 📌 What Are We Building?

By the end of this chapter series, we'll build this flow:

```
User

↓

Click "Continue with Google"

↓

Google Login Page

↓

User Grants Permission

↓

Google Redirects to Backend

↓

Passport Verifies User

↓

Backend Creates JWT

↓

JWT Stored in Cookie

↓

User Logged In
```

This is the same authentication flow used by many real-world applications.

---

# 🚀 Step 1 - Create a New Project

Open your terminal.

Create a new folder:

```bash
mkdir google-auth-demo
```

Move into the folder:

```bash
cd google-auth-demo
```

Initialize a Node.js project:

```bash
npm init -y
```

---

# What Does `npm init -y` Do?

This command creates a file called:

```
package.json
```

without asking any questions.

Instead of filling details manually, npm uses default values.

---

# 📄 Understanding `package.json`

Example:

```json
{
  "name": "google-auth-demo",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "start": "node index.js"
  }
}
```

Let's understand each field.

---

## `name`

```json
"name": "google-auth-demo"
```

The name of your project.

---

## `version`

```json
"version": "1.0.0"
```

Represents the current version of your application.

Semantic Versioning format:

```
MAJOR.MINOR.PATCH

Example:

1.0.0
```

- MAJOR → Breaking changes
- MINOR → New features
- PATCH → Bug fixes

---

## `main`

```json
"main": "index.js"
```

The default entry point of your Node.js application.

When you run:

```bash
node .
```

Node looks for this file.

---

## `scripts`

```json
"scripts": {
    "start":"node index.js"
}
```

Instead of typing:

```bash
node index.js
```

you can simply run:

```bash
npm start
```

Scripts help automate common tasks.

---

# 📦 Step 2 - Install Dependencies

Run:

```bash
npm install express passport passport-google-oauth20 dotenv jsonwebtoken cookie-parser
```

---

# Install Development Dependency

```bash
npm install -D nodemon
```

---

# Why Do We Need These Packages?

Let's understand each package one by one.

---

# 📦 Express

Install:

```bash
npm install express
```

Purpose:

Express is a web framework for Node.js.

It helps us create:

- Routes
- APIs
- Middleware
- HTTP Server

Example:

```javascript
app.get("/", (req, res) => {
    res.send("Hello World");
});
```

Without Express, creating routes in Node.js would require much more code.

---

# 📦 Passport

Install:

```bash
npm install passport
```

Purpose:

Passport is an authentication middleware.

It manages:

- Authentication
- Login Strategies
- User Verification
- Authentication Flow

Passport itself doesn't know how to log in with Google.

It only provides the authentication framework.

---

# 📦 passport-google-oauth20

Install:

```bash
npm install passport-google-oauth20
```

Purpose:

This package adds the Google OAuth strategy to Passport.

It knows how to:

- Redirect users to Google.
- Exchange the Authorization Code for tokens.
- Fetch the user's profile.
- Return the authenticated user.

Without this package, Passport cannot communicate with Google.

---

# 📦 dotenv

Install:

```bash
npm install dotenv
```

Purpose:

Loads environment variables from a `.env` file.

Example:

```
GOOGLE_CLIENT_ID=xxxxxxxx
GOOGLE_CLIENT_SECRET=xxxxxxxx
JWT_SECRET=mysecret
```

Instead of writing secrets directly in your code, you access them using:

```javascript
process.env.GOOGLE_CLIENT_ID
```

This improves security and makes it easier to manage different environments.

---

# 📦 jsonwebtoken

Install:

```bash
npm install jsonwebtoken
```

Purpose:

Creates and verifies JWTs.

Google authenticates the user, but your application still needs its own session mechanism.

We'll use JWT to:

- Keep users logged in.
- Protect private routes.
- Store application-specific information.

Example:

```javascript
const token = jwt.sign(
    {
        id:user._id
    },
    process.env.JWT_SECRET
);
```

We'll study JWT implementation in a later chapter.

---

# 📦 cookie-parser

Install:

```bash
npm install cookie-parser
```

Purpose:

Reads cookies sent by the browser.

Example:

```
Cookie:

token=eyJhbGciOi...
```

Instead of manually parsing cookies, Express can access them easily:

```javascript
req.cookies.token
```

---

# 📦 Nodemon

Install:

```bash
npm install -D nodemon
```

Purpose:

Automatically restarts the server whenever a file changes.

Without Nodemon:

```
Edit file

↓

Stop server

↓

Run again
```

With Nodemon:

```
Edit file

↓

Save

↓

Server Restarts Automatically
```

This makes development much faster.

---

# 📁 Suggested Project Structure

```
google-auth-demo/

│── node_modules/
│── .env
│── .gitignore
│── package.json
│── package-lock.json
│── index.js
│── routes/
│── config/
│── controllers/
│── middleware/
│── models/
```

As the project grows, we'll place different responsibilities into separate folders.

---

# ▶️ Running the Project

For development:

```bash
npx nodemon index.js
```

Or add this to your `package.json`:

```json
"scripts": {
    "dev":"nodemon index.js",
    "start":"node index.js"
}
```

Now you can run:

```bash
npm run dev
```

---

# ⚠️ Common Mistakes

### Forgetting to install dependencies

Error:

```text
Cannot find module 'passport'
```

Install the missing package:

```bash
npm install passport
```

---

### Committing `.env` to GitHub

Never upload:

```
.env
```

Add it to `.gitignore`:

```text
node_modules
.env
```

---

### Installing Nodemon Globally Without Need

You don't need:

```bash
npm install -g nodemon
```

A project-level installation is usually enough.

---

### Hardcoding Secrets

❌ Wrong

```javascript
const secret = "my-secret-key";
```

✔ Correct

```javascript
const secret = process.env.JWT_SECRET;
```

---

# 📝 Summary

In this chapter, you learned:

- How to initialize a Node.js project.
- What `package.json` is.
- The purpose of each dependency.
- How to organize your project.
- How to run your development server.

Everything is now ready for building Google Authentication.

---

# 🎤 Interview Questions

### 1. Why do we use Passport.js?

Passport provides a flexible authentication framework for Node.js and supports multiple authentication strategies, including Google OAuth.

---

### 2. What is the purpose of `dotenv`?

It loads environment variables from a `.env` file, allowing sensitive information like API keys and secrets to stay out of the source code.

---

### 3. Why do we use `passport-google-oauth20`?

It implements Google's OAuth 2.0 strategy, enabling Passport to authenticate users with their Google accounts.

---

### 4. Why is `jsonwebtoken` needed if Google already authenticates the user?

Google verifies the user's identity, but your application still needs its own token to manage sessions, roles, permissions, and protected routes.

---

### 5. Why do we use Nodemon during development?

Nodemon automatically restarts the server whenever project files change, improving the development workflow.

---

# 🚀 What's Next?

In **Chapter 4 – Part 2**, we'll start writing our first Express application.

We'll cover:

- Creating `index.js`
- Setting up Express
- Using `dotenv`
- `express.json()`
- `cookie-parser`
- `passport.initialize()`
- Starting the server
- Understanding every line of code

# 🔐 Chapter 4 - Project Setup & Passport.js Implementation
# Part 2 - Setting Up Express Server

> **"Before implementing Google Authentication, we need a running Express server that can handle requests and middleware."**

In this chapter, we'll create our first Express application and understand every line of code.

---

# 📖 Table of Contents

- Learning Objectives
- Creating `index.js`
- Importing Modules
- Understanding ES Modules
- Creating an Express Application
- Middleware
- `express.json()`
- `express.urlencoded()`
- `cookie-parser`
- `passport.initialize()`
- Creating Routes
- Starting the Server
- Complete Code
- Common Mistakes
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you will understand:

- How Express creates a server.
- What middleware is.
- Why `express.json()` is required.
- Why `cookie-parser` is used.
- Why `passport.initialize()` is needed.
- How the server starts listening for requests.

---

# Project Structure

```
google-auth-demo/

│── node_modules/
│── .env
│── package.json
│── index.js
```

We'll write everything inside

```
index.js
```

---

# Step 1 - Create index.js

Create a file named

```
index.js
```

---

# Step 2 - Import Required Packages

```javascript
import express from "express";
import dotenv from "dotenv";
import passport from "passport";
import cookieParser from "cookie-parser";
```

---

# Why Are We Importing These?

## Express

```javascript
import express from "express";
```

Provides the web framework for building APIs and handling HTTP requests.

---

## dotenv

```javascript
import dotenv from "dotenv";
```

Loads environment variables from the `.env` file.

Without it,

```javascript
process.env.GOOGLE_CLIENT_ID
```

would be `undefined`.

---

## Passport

```javascript
import passport from "passport";
```

Passport is the authentication middleware.

Right now, it doesn't know anything about Google.

Later we'll configure Google Strategy.

---

## Cookie Parser

```javascript
import cookieParser from "cookie-parser";
```

Reads cookies sent by the browser.

Example:

```
Cookie:

token=abc123
```

becomes

```javascript
req.cookies.token
```

---

# Step 3 - Configure dotenv

```javascript
dotenv.config();
```

---

## What Does It Do?

Reads

```
.env
```

Example

```
GOOGLE_CLIENT_ID=xxxxxxxx

JWT_SECRET=abcdef
```

and loads them into

```javascript
process.env
```

Now

```javascript
process.env.JWT_SECRET
```

works anywhere in your application.

---

# Step 4 - Create Express Application

```javascript
const app = express();
```

---

# What Happens Here?

Think of Express as a factory.

```
express()

↓

Creates

↓

Express Application
```

The returned object

```javascript
app
```

can now

- Create routes
- Use middleware
- Listen for requests
- Send responses

---

# Step 5 - Add Middleware

```javascript
app.use(express.json());
```

---

# Why?

Browsers often send JSON.

Example

```json
{
    "name":"Basak"
}
```

Without

```javascript
express.json()
```

this won't work

```javascript
req.body
```

because Express doesn't automatically understand JSON.

---

# Request Flow

Without Middleware

```
Request

↓

Raw JSON

↓

Express

↓

❌ Cannot Read
```

With Middleware

```
Request

↓

express.json()

↓

JavaScript Object

↓

req.body
```

---

# Example

Request

```json
{
"name":"Basak"
}
```

Now

```javascript
console.log(req.body);
```

Output

```javascript
{
name:"Basak"
}
```

---

# Step 6 - URL Encoded Middleware

```javascript
app.use(
express.urlencoded({
extended:true
})
);
```

---

# Why?

When HTML forms submit data,

they don't send JSON.

They send

```
application/x-www-form-urlencoded
```

Example

```
name=Basak

age=22
```

This middleware converts it into

```javascript
req.body
```

---

# Step 7 - Cookie Parser

```javascript
app.use(cookieParser());
```

---

# Why?

Suppose browser sends

```
Cookie:

token=ABC123
```

Without Cookie Parser

```javascript
req.cookies
```

is

```
undefined
```

After adding it

```javascript
req.cookies.token
```

works.

---

# Step 8 - Initialize Passport

```javascript
app.use(passport.initialize());
```

---

# Why Is This Required?

Passport works as middleware.

Before Passport can authenticate users,

it must initialize itself.

Think of it like turning on a machine.

```
Passport Installed

↓

passport.initialize()

↓

Passport Ready
```

Without initialization,

authentication won't work.

---

# Important Difference

Initialization

```javascript
passport.initialize()
```

Session Support

```javascript
passport.session()
```

For JWT-based authentication,

we usually use only

```javascript
passport.initialize()
```

We'll discuss sessions in a later chapter.

---

# Step 9 - Create Home Route

```javascript
app.get("/",(req,res)=>{

res.send("Server Running");

});
```

---

# Understanding This Route

```
GET /

↓

User Opens

http://localhost:3000/

↓

Server Responds

↓

Server Running
```

---

## req

Contains information about

- URL
- Headers
- Cookies
- Body
- User

---

## res

Used to send response.

Example

```javascript
res.send("Hello");
```

---

# Step 10 - Start the Server

```javascript
const PORT=3000;

app.listen(PORT,()=>{

console.log(
`Server running on port ${PORT}`
);

});
```

---

# What Does app.listen() Do?

Express starts listening for incoming requests.

```
Browser

↓

http://localhost:3000

↓

Express Server

↓

Route Found

↓

Response Sent
```

Without

```javascript
app.listen()
```

your application never starts.

---

# Complete Code

```javascript
import express from "express";
import dotenv from "dotenv";
import passport from "passport";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

app.use(express.json());

app.use(
express.urlencoded({
extended:true
})
);

app.use(cookieParser());

app.use(passport.initialize());

app.get("/",(req,res)=>{

res.send("Server Running");

});

const PORT=3000;

app.listen(PORT,()=>{

console.log(
`Server running on port ${PORT}`
);

});
```

---

# Request Lifecycle

```
Browser

↓

HTTP Request

↓

Express

↓

express.json()

↓

express.urlencoded()

↓

cookie-parser

↓

passport.initialize()

↓

Matching Route

↓

Response
```

---

# Common Mistakes

## Forgetting dotenv.config()

Result

```javascript
process.env.GOOGLE_CLIENT_ID
```

returns

```
undefined
```

---

## Forgetting express.json()

Result

```javascript
req.body
```

is

```
undefined
```

for JSON requests.

---

## Forgetting cookie-parser

Result

```javascript
req.cookies
```

doesn't work.

---

## Forgetting passport.initialize()

Result

Passport strategies never execute.

Authentication fails.

---

## Forgetting app.listen()

Your server never starts.

---

# Best Practices

✔ Initialize middleware before defining routes.

✔ Keep sensitive values inside `.env`.

✔ Use middleware only when required.

✔ Keep `index.js` small as the project grows.

---

# 📝 Summary

In this chapter, you learned:

- How to create an Express server.
- Why middleware exists.
- How `express.json()` works.
- Why `express.urlencoded()` is used.
- How `cookie-parser` parses browser cookies.
- Why Passport must be initialized.
- How Express starts listening for requests.

Your server is now ready for Google Authentication.

---

# 🎤 Interview Questions

### 1. What is middleware in Express?

Middleware is a function that runs during the request-response cycle. It can modify the request, response, or pass control to the next middleware.

---

### 2. Why do we use `express.json()`?

It parses incoming JSON request bodies and makes the data available in `req.body`.

---

### 3. What is the purpose of `express.urlencoded()`?

It parses URL-encoded form data (such as data submitted from HTML forms) and makes it available in `req.body`.

---

### 4. Why do we use `cookie-parser`?

It parses cookies from the incoming request and exposes them through `req.cookies`.

---

### 5. Why is `passport.initialize()` required?

It initializes Passport middleware so it can process authentication requests and strategies.

---

### 6. What does `app.listen()` do?

It starts the Express server and makes it listen for incoming HTTP requests on the specified port.

---

# 🚀 What's Next?

In **Chapter 4 – Part 3**, we'll configure **Passport.js with Google OAuth**.

We'll learn:

- Installing Google Strategy
- `passport.use()`
- `new GoogleStrategy()`
- `clientID`
- `clientSecret`
- `callbackURL`
- The Verify Callback
- Understanding `accessToken`, `refreshToken`, `profile`, and `done()`


# 🔐 Chapter 4 - Project Setup & Passport.js Implementation
# Part 3 - Configuring Passport with Google OAuth 2.0

> **"Passport is just a framework. To authenticate with Google, we must teach Passport how to communicate with Google's OAuth server."**

In this chapter, we'll configure Passport.js using the Google OAuth 2.0 strategy and understand every part of the authentication process.

---

# 📖 Table of Contents

- Learning Objectives
- What is a Passport Strategy?
- Creating `passport.js`
- Importing Required Modules
- Understanding `GoogleStrategy`
- `passport.use()`
- `clientID`
- `clientSecret`
- `callbackURL`
- The Verify Callback Function
- Understanding `accessToken`
- Understanding `refreshToken`
- Understanding `profile`
- Understanding `done()`
- Complete Code
- Common Mistakes
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you will understand:

- What a Passport Strategy is.
- Why Passport needs a strategy.
- How Google OAuth Strategy works.
- The purpose of `clientID`, `clientSecret`, and `callbackURL`.
- What happens inside the Verify Callback.
- The role of `accessToken`, `refreshToken`, `profile`, and `done()`.

---

# What is a Passport Strategy?

Passport itself doesn't know how to authenticate users.

Think of Passport as a smartphone.

A smartphone is useful only after installing apps.

Similarly,

Passport becomes useful only after installing authentication strategies.

Examples:

- Local Strategy → Email & Password
- Google Strategy → Google Login
- GitHub Strategy → GitHub Login
- Facebook Strategy → Facebook Login

Each strategy teaches Passport how to authenticate with a specific provider.

---

# Project Structure

```
google-auth-demo/

│── config/
│     └── passport.js
│
│── index.js
│── package.json
│── .env
```

We'll create a new file:

```
config/passport.js
```

---

# Step 1 - Import Required Modules

```javascript
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
```

---

# Why These Imports?

## Passport

```javascript
import passport from "passport";
```

This gives us the Passport instance where we'll register strategies.

---

## Google Strategy

```javascript
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
```

The package exports many things.

We're importing the `Strategy` class and renaming it to `GoogleStrategy`.

This is simply for readability.

Instead of writing:

```javascript
new Strategy(...)
```

we write:

```javascript
new GoogleStrategy(...)
```

which clearly indicates the authentication provider.

---

# Step 2 - Register the Strategy

```javascript
passport.use(
    new GoogleStrategy(
        {
            // Configuration
        },
        verifyCallback
    )
);
```

---

# What Does `passport.use()` Do?

`passport.use()` registers an authentication strategy.

Think of it as telling Passport:

> "Whenever someone asks to authenticate with Google, use this strategy."

Without this,

Passport has no idea what `"google"` means.

---

# Step 3 - Configuration Object

```javascript
{
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
}
```

This object contains all the information Google needs to identify your application.

---

# clientID

```javascript
clientID: process.env.GOOGLE_CLIENT_ID
```

The Client ID is the **public identifier** of your application.

Google uses it to answer:

> "Which application is requesting authentication?"

It is safe to expose the Client ID in frontend applications.

---

# clientSecret

```javascript
clientSecret: process.env.GOOGLE_CLIENT_SECRET
```

The Client Secret is like your application's password.

Google uses it to verify:

> "Is this really the application that owns this Client ID?"

Never expose it to the browser.

Always keep it on the backend.

---

# callbackURL

```javascript
callbackURL: "/auth/google/callback"
```

After successful login,

Google redirects the user to this URL.

Flow:

```
User

↓

Login with Google

↓

Google Authentication

↓

Redirect

↓

/auth/google/callback
```

This URL **must exactly match** the Redirect URI configured in Google Cloud Console.

---

# Step 4 - The Verify Callback

```javascript
(accessToken, refreshToken, profile, done) => {

}
```

This function executes **only after Google successfully authenticates the user**.

Google has already verified:

- Email
- Password
- Identity

Now Passport provides your application with useful information.

---

# Understanding `accessToken`

```javascript
(accessToken, ...)
```

The Access Token allows your application to access Google APIs on behalf of the user.

Example:

- Google Drive API
- Gmail API
- Calendar API

If your application only needs login,

you may never use this token.

---

# Understanding `refreshToken`

```javascript
(refreshToken, ...)
```

The Refresh Token is used to request a new Access Token after it expires.

Important:

Google may not send a Refresh Token every time.

For basic Google Sign-In, many applications don't use it.

---

# Understanding `profile`

```javascript
(profile, ...)
```

This is the object you'll use most often.

Passport retrieves the user's profile information from Google and provides it here.

Example:

```javascript
console.log(profile);
```

Output:

```javascript
{
    id: "123456789",

    displayName: "Basak",

    name: {
        familyName: "Pramanik",
        givenName: "Basak"
    },

    emails: [
        {
            value: "basak@gmail.com"
        }
    ],

    photos: [
        {
            value: "https://..."
        }
    ]
}
```

This is the information you'll save in your database.

---

# Understanding `done()`

```javascript
done(error, user);
```

`done()` tells Passport whether authentication succeeded or failed.

Syntax:

```javascript
done(error, user);
```

Examples:

Authentication succeeded:

```javascript
done(null, profile);
```

Authentication failed:

```javascript
done(error, null);
```

No error, but user not allowed:

```javascript
done(null, false);
```

---

# Why Do We Pass `profile`?

```javascript
done(null, profile);
```

Passport stores this object internally.

Later,

inside the callback route,

you can access it using:

```javascript
req.user
```

So,

```javascript
req.user === profile
```

in our current implementation.

Later, instead of returning the raw Google profile, we'll return our own user object from the database.

---

# Complete Strategy

```javascript
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: "/auth/google/callback",
        },
        (accessToken, refreshToken, profile, done) => {

            return done(null, profile);

        }
    )
);
```

---

# Authentication Flow

```
User

↓

Click Login

↓

Passport

↓

Google Strategy

↓

Google Login

↓

Google Verifies User

↓

Returns Tokens

↓

Passport Retrieves Profile

↓

Verify Callback Executes

↓

done(null, profile)

↓

req.user Created

↓

Next Middleware
```

---

# Common Mistakes

## Forgetting to import `passport.js`

If you never import the file containing `passport.use(...)`, the strategy is never registered.

Result:

```
Unknown authentication strategy "google"
```

---

## Wrong Callback URL

Your code:

```
/auth/google/callback
```

Google Console:

```
/callback/google
```

Result:

```
redirect_uri_mismatch
```

---

## Exposing Client Secret

❌ Never write:

```javascript
clientSecret: "abcd1234"
```

✔ Always use:

```javascript
process.env.GOOGLE_CLIENT_SECRET
```

---

## Returning Nothing

Wrong:

```javascript
(profile, done) => {

}
```

Passport keeps waiting.

Always call `done()`.

---

# 📝 Summary

In this chapter, you learned:

- What a Passport Strategy is.
- How `passport.use()` registers Google authentication.
- The purpose of `clientID`, `clientSecret`, and `callbackURL`.
- What happens inside the Verify Callback.
- The role of `accessToken`, `refreshToken`, `profile`, and `done()`.

Passport is now configured and ready to authenticate users.

---

# 🎤 Interview Questions

### 1. What is a Passport Strategy?

A strategy defines how Passport authenticates users with a specific provider such as Google, GitHub, or a local username/password system.

---

### 2. Why do we use `passport.use()`?

To register an authentication strategy with Passport so it knows how to handle authentication requests.

---

### 3. What is the purpose of `clientID`?

It identifies your application to Google's OAuth server.

---

### 4. Why is the `clientSecret` important?

It proves your application's identity to Google and must remain confidential.

---

### 5. What does the Verify Callback do?

It runs after Google successfully authenticates the user and allows your application to process the user's information.

---

### 6. What is `profile`?

`profile` is the user information retrieved by Passport from Google, such as the user's ID, name, email, and profile picture.

---

### 7. What does `done(null, profile)` mean?

It tells Passport that authentication succeeded and that `profile` should become the authenticated user object (`req.user`).

---

# 🚀 What's Next?

In **Chapter 4 – Part 4**, we'll finally create the Google Login route.

We'll understand:

- `passport.authenticate()`
- `scope`
- Why users are redirected to Google
- What middleware Passport returns
- Why `passport.authenticate()` isn't called directly
- The complete redirect flow from your server to Google's login page.


# 🔐 Chapter 4 - Project Setup & Passport.js Implementation
# Part 4 - Google Login Route & passport.authenticate()

> **"Authentication doesn't start automatically. We need a route that tells Passport to begin the Google OAuth flow."**

In this chapter, we'll create the Google Login route and understand every line of code behind `passport.authenticate()`.

---

# 📖 Table of Contents

- Learning Objectives
- Why Do We Need a Login Route?
- Creating `/auth/google`
- Understanding `passport.authenticate()`
- What is Middleware?
- Why `passport.authenticate()` Returns Middleware
- Understanding `scope`
- Complete Authentication Flow
- Under the Hood
- Common Mistakes
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you will understand:

- Why we need a Google Login route.
- What `passport.authenticate()` does.
- Why it returns middleware.
- What OAuth scopes are.
- Why the user is redirected to Google.
- The complete request flow.

---

# The Goal

When a user clicks:

```
Continue with Google
```

the browser should open Google's login page.

But how?

Your frontend sends a request to:

```
GET /auth/google
```

Your backend handles that request using Passport.

---

# Creating the Login Route

```javascript
app.get(
    "/auth/google",
    passport.authenticate("google", {
        scope: ["profile", "email"]
    })
);
```

This single line starts the entire OAuth process.

---

# Understanding `app.get()`

```javascript
app.get(path, middleware);
```

It tells Express:

> "When someone sends a GET request to this path, execute this middleware."

Here,

```javascript
"/auth/google"
```

is the path,

and

```javascript
passport.authenticate(...)
```

is the middleware.

---

# What is `passport.authenticate()`?

Many beginners think this function immediately authenticates the user.

It doesn't.

Instead,

it **returns an Express middleware function**.

Think of it like this:

```javascript
const middleware = passport.authenticate(...);

app.get("/auth/google", middleware);
```

Passport prepares the middleware.

Express executes it when a request arrives.

---

# Why Doesn't It Run Immediately?

Consider this:

```javascript
app.get("/hello", sayHello);
```

Notice that we pass the function,

not the result of calling it.

The same idea applies here.

Passport gives Express a function.

Express decides **when** to execute it.

---

# Under the Hood

When Express receives

```
GET /auth/google
```

it executes something similar to:

```javascript
function middleware(req, res, next) {

    // Start Google OAuth

}
```

You don't see this function,

because Passport creates it for you.

---

# What Happens Inside the Middleware?

Passport performs several tasks automatically:

1. Finds the `"google"` strategy.
2. Builds the Google Authorization URL.
3. Adds required query parameters.
4. Redirects the browser to Google.

---

# Finding the Strategy

Earlier we registered:

```javascript
passport.use(
    new GoogleStrategy(...)
);
```

Passport stored it internally.

Now,

```javascript
passport.authenticate("google")
```

means:

> "Use the strategy named `google`."

---

# Building the Authorization URL

Passport creates a URL similar to:

```text
https://accounts.google.com/o/oauth2/v2/auth
```

along with query parameters such as:

```
client_id=...

redirect_uri=...

scope=...

response_type=code
```

You don't build this URL manually.

Passport does it for you.

---

# Redirecting the Browser

Finally,

Passport sends an HTTP redirect.

Example:

```http
HTTP/1.1 302 Found
Location: https://accounts.google.com/o/oauth2/v2/auth?...
```

The browser automatically follows this redirect.

That's why Google's login page opens.

---

# Understanding `scope`

Our code:

```javascript
scope: ["profile", "email"]
```

A scope defines

> "What information is your application requesting?"

---

# `profile`

```javascript
"profile"
```

Allows access to:

- Google User ID
- Name
- Profile Picture

---

# `email`

```javascript
"email"
```

Allows access to:

- Email Address
- Email Verification Status

---

# Why Ask for Scopes?

Google asks the user:

```
This application wants access to:

✓ Your Name

✓ Your Email

Allow?
```

Without scopes,

Google doesn't know what your application needs.

---

# Complete Request Flow

```
User

↓

Click "Continue with Google"

↓

Frontend

↓

GET /auth/google

↓

Express

↓

passport.authenticate()

↓

Google Strategy

↓

Build Authorization URL

↓

HTTP 302 Redirect

↓

Google Login Page
```

---

# What the Browser Sees

Initially:

```
http://localhost:3000/auth/google
```

Immediately after:

```
https://accounts.google.com/...
```

The browser changed location because of the redirect.

---

# Why Don't We Use `res.redirect()` Ourselves?

Technically,

you could manually create the Google OAuth URL and call:

```javascript
res.redirect(url);
```

But:

- You'd have to generate the correct URL.
- Include all required query parameters.
- Handle future OAuth changes.

Passport already does all of this safely.

---

# Request Lifecycle

```
Browser

↓

GET /auth/google

↓

Express Route

↓

passport.authenticate()

↓

Google Strategy

↓

Generate Authorization URL

↓

HTTP 302 Redirect

↓

Browser Opens Google
```

---

# Common Mistakes

## Calling `passport.authenticate()` Incorrectly

❌ Wrong

```javascript
app.get("/auth/google", (req, res) => {

    passport.authenticate("google");

});
```

Nothing happens,

because the returned middleware is never executed.

---

✔ Correct

```javascript
app.get(
    "/auth/google",
    passport.authenticate("google", {
        scope: ["profile", "email"]
    })
);
```

---

## Forgetting to Register the Strategy

If you never imported your `passport.js` configuration,

Passport doesn't know what `"google"` means.

Error:

```
Unknown authentication strategy "google"
```

---

## Missing Scope

Without requesting the correct scopes,

your application may not receive the user's email or profile information.

---

# 📝 Summary

In this chapter, you learned:

- Why we need a login route.
- How `passport.authenticate()` works.
- Why it returns middleware.
- How Passport builds the Google Authorization URL.
- Why the browser is redirected.
- The purpose of OAuth scopes.

At this point,

your application can successfully send users to Google's login page.

---

# 🎤 Interview Questions

### 1. What does `passport.authenticate()` return?

It returns an Express middleware function that handles the authentication process.

---

### 2. Why do we pass `passport.authenticate()` directly to `app.get()`?

Because Express expects middleware functions. Passport provides one that starts the OAuth flow.

---

### 3. What is the purpose of `scope`?

Scopes define which user information or Google resources the application is requesting permission to access.

---

### 4. Why is the user redirected to Google?

Passport generates the Google Authorization URL and sends an HTTP 302 redirect, causing the browser to open Google's login page.

---

### 5. Why don't we manually create the Google OAuth URL?

Passport's Google Strategy handles URL generation, required parameters, and protocol details automatically, reducing complexity and preventing mistakes.

---

# 🚀 What's Next?

In **Chapter 4 – Part 5**, we'll cover the callback route:

- `GET /auth/google/callback`
- How Google sends the Authorization Code
- How Passport exchanges the code for tokens
- Why the Verify Callback executes
- Understanding `req.user`
- Understanding `done()`
- Complete login flow from click to successful authentication


# 🔐 Chapter 4 - Project Setup & Passport.js Implementation
# Part 5 - Google Callback Route & Complete Authentication Flow

> **"The login route sends the user to Google. The callback route brings the user back to your application."**

This is the most important part of Google Authentication.

Here, Passport exchanges the Authorization Code for tokens, retrieves the user's information, and finally authenticates the user.

---

# 📖 Table of Contents

- Learning Objectives
- What is the Callback Route?
- Creating `/auth/google/callback`
- Understanding `passport.authenticate()`
- Where Does the Authorization Code Come From?
- How Passport Exchanges the Code
- Understanding the Verify Callback
- Where Does `profile` Come From?
- Understanding `done()`
- Understanding `req.user`
- Complete Authentication Flow
- Common Mistakes
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you'll understand:

- Why we need a callback route.
- What Google sends back after login.
- How Passport exchanges the Authorization Code.
- How the Verify Callback executes.
- What `done()` actually does.
- How `req.user` is created.

---

# What is the Callback Route?

Earlier,

our login route was

```javascript
app.get(
"/auth/google",
passport.authenticate("google",{
scope:["profile","email"]
})
);
```

This route sends the user to Google.

After login,

Google must return the user somewhere.

That place is called the

```
Callback Route
```

---

# Creating the Callback Route

```javascript
app.get(
"/auth/google/callback",

passport.authenticate("google",{
session:false,
failureRedirect:"/"
}),

(req,res)=>{

console.log(req.user);

res.send("Google Login Successful");

}
);
```

Let's understand every line.

---

# Step 1

Google authenticates the user.

```
User

↓

Google Login

↓

Success
```

---

# Step 2

Google creates

```
Authorization Code
```

Example

```
4/0AfJoh...
```

This code is temporary.

It is **not** the Access Token.

---

# Step 3

Google redirects the browser.

Example

```
GET

/auth/google/callback?code=4/0AfJoh...
```

Notice

Google sends

```
code
```

inside the URL.

---

# Browser Request

```
Browser

↓

GET

/auth/google/callback?code=xyz
```

Express receives this request.

---

# Step 4

Passport Handles the Callback

```javascript
passport.authenticate(
"google"
)
```

Passport reads

```
code
```

from the URL.

---

# What Happens Next?

Passport sends a request to Google.

Something similar to

```
POST

https://oauth2.googleapis.com/token
```

Google receives

- Authorization Code
- Client ID
- Client Secret
- Redirect URI

Google verifies everything.

---

# Google Returns

If everything is valid,

Google returns

```
Access Token

Refresh Token

ID Token
```

Passport receives these tokens.

---

# Passport Retrieves User Information

Using the Access Token,

Passport requests the user's profile.

Example

```
GET

https://www.googleapis.com/oauth2/v2/userinfo
```

Google returns

```json
{
"name":"Basak",

"email":"basak@gmail.com",

"picture":"..."
}
```

Passport converts this into

```
profile
```

---

# The Verify Callback Executes

Remember this code?

```javascript
passport.use(

new GoogleStrategy(

{

clientID:...,

clientSecret:...,

callbackURL:...

},

(accessToken,refreshToken,profile,done)=>{

return done(null,profile);

}

)

);
```

This callback finally runs.

---

# Where Does `profile` Come From?

Many beginners think

Google sends

```
profile
```

directly.

Actually,

the flow is

```
Google

↓

Access Token

↓

Passport

↓

Google UserInfo API

↓

Passport Builds

↓

profile
```

Passport gives you a convenient JavaScript object.

---

# Example Profile

```javascript
{

id:"12345",

displayName:"Basak",

emails:[

{

value:"basak@gmail.com"

}

],

photos:[

{

value:"https://..."

}

]

}
```

---

# Understanding `done()`

Syntax

```javascript
done(error,user);
```

---

# Authentication Success

```javascript
done(null,profile);
```

Meaning

```
No Error

↓

Authenticated User

↓

Continue
```

---

# Authentication Failure

```javascript
done(error,null);
```

Meaning

```
Something went wrong.

Stop authentication.
```

---

# User Not Allowed

```javascript
done(null,false);
```

Meaning

```
Authentication failed,

but there wasn't a system error.
```

Passport redirects using

```
failureRedirect
```

---

# What Does Passport Do After `done()`?

Passport stores

```
profile
```

inside

```
req.user
```

So

```javascript
req.user
```

becomes

```javascript
profile
```

---

# Why Can We Access `req.user`?

Because Passport attaches the authenticated user to the request object.

Example

```javascript
(req,res)=>{

console.log(req.user);

}
```

Output

```javascript
{

id:"12345",

displayName:"Basak",

emails:[...]

}
```

---

# Understanding `session:false`

```javascript
passport.authenticate(
"google",
{
session:false
}
)
```

Passport supports two approaches:

### Session-based Authentication

```javascript
session:true
```

Passport stores the user in a server-side session.

---

### JWT-based Authentication

```javascript
session:false
```

Passport authenticates the user but does not create a session.

This is the preferred approach for REST APIs.

Later,

we'll create our own JWT.

---

# Understanding `failureRedirect`

```javascript
failureRedirect:"/"
```

If authentication fails,

Passport redirects the user to

```
/
```

instead of throwing an error.

---

# Complete Flow

```
User

↓

Click Login

↓

GET /auth/google

↓

Passport

↓

Google Login

↓

User Authenticated

↓

Authorization Code

↓

Google Redirects

↓

GET /auth/google/callback?code=...

↓

Passport Exchanges Code

↓

Google Returns Tokens

↓

Passport Fetches Profile

↓

Verify Callback

↓

done(null,profile)

↓

req.user Created

↓

Next Middleware

↓

Response Sent
```

---

# Under the Hood

```
passport.authenticate()

↓

Read Authorization Code

↓

Exchange Code

↓

Receive Tokens

↓

Fetch User Profile

↓

Execute Verify Callback

↓

done()

↓

Attach req.user

↓

Call next()
```

---

# Common Mistakes

## Forgetting `session:false`

If you're building a JWT-based API and accidentally enable Passport sessions without configuring them, Passport will expect session middleware and can produce errors.

---

## Never Calling `done()`

Wrong

```javascript
(accessToken,profile)=>{

}
```

Passport waits forever.

Always call

```javascript
done(...)
```

---

## Returning Raw Profile Forever

For learning,

```javascript
done(null,profile);
```

is fine.

In production,

return your own database user.

---

## Forgetting the Callback Route

Google redirects to

```
/auth/google/callback
```

If that route doesn't exist,

Express returns

```
404 Not Found
```

---

# Best Practices

✔ Return your own database user.

✔ Keep `session:false` when using JWT.

✔ Handle errors inside the Verify Callback.

✔ Never expose Access Tokens to the frontend unless required.

✔ Generate your own JWT after successful authentication.

---

# 📝 Summary

In this chapter, you learned:

- How Google redirects back to your application.
- How Passport exchanges the Authorization Code.
- Where `profile` comes from.
- What `done()` does.
- Why `req.user` exists.
- Why `session:false` is used.
- The complete authentication flow.

Your application can now authenticate users with Google.

---

# 🎤 Interview Questions

### 1. What is the purpose of the callback route?

It receives the Authorization Code from Google after the user successfully authenticates.

---

### 2. Does Google send the user profile directly?

No. Google returns an Authorization Code first. Passport exchanges it for tokens and then retrieves the user's profile.

---

### 3. What does `done(null, profile)` mean?

It tells Passport that authentication succeeded and that the authenticated user is `profile`.

---

### 4. What is `req.user`?

`req.user` is the authenticated user object attached to the request by Passport after successful authentication.

---

### 5. Why do we use `session:false`?

Because we'll manage authentication using JWT instead of Passport's session-based authentication.

---

### 6. What happens if `done()` is never called?

Passport cannot determine whether authentication succeeded or failed, so the request never completes.

---

# 🚀 What's Next?

In **Chapter 5 – Database Integration & JWT Authentication**, we'll build a production-ready authentication system.

We'll learn:

- Creating the User model
- Finding or creating users in MongoDB
- Generating JWT
- Storing JWT in HTTP-only cookies
- Protecting routes
- Logout
- Authentication middleware