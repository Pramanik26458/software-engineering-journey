# 🔐 Chapter 5 - Database Integration & JWT Authentication
# Part 1 - Why Do We Need a Database? Designing the User Model

> **"Google tells us who the user is. Our database remembers who the user is."**

Google Authentication is only the first step.

A real application needs its own database to store users and application-specific information.

---

# 📖 Table of Contents

- Learning Objectives
- Why Isn't Google Authentication Enough?
- Why Do We Need a Database?
- What Information Does Google Give Us?
- Why Save Users in MongoDB?
- Designing the User Model
- Understanding Every Field
- Creating the User Schema
- Understanding `googleId`
- Future Scalability
- Common Mistakes
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you will understand:

- Why Google Authentication alone isn't enough.
- Why every application needs its own database.
- How to design a production-ready User model.
- Why we store Google's information inside MongoDB.
- What each field in the User model represents.

---

# The Big Question

Many beginners ask:

> "If Google already gives me the user's information, why should I save it in my database?"

This is one of the most common interview questions.

Let's answer it.

---

# What Google Gives Us

After successful authentication,

Passport provides:

```javascript
profile
```

Example:

```javascript
{
    id: "118928372938",

    displayName: "Basak",

    emails: [
        {
            value: "basak@gmail.com"
        }
    ],

    photos: [
        {
            value: "https://lh3.googleusercontent.com/..."
        }
    ]
}
```

Looks useful.

So why not use this forever?

---

# The Problem

Imagine you're building

```
Moodify
```

Users can

- Like Songs
- Create Playlists
- Buy Premium
- Follow Friends
- Change Settings

Does Google store these?

❌ No.

Google only knows

```
Who the user is.
```

Google doesn't know

```
How your application works.
```

---

# Real Life Example

Suppose

you log into Spotify using Google.

Google verifies

```
Yes,

this is Basak.
```

But

does Google know

- Your playlists?
- Favorite artists?
- Listening history?
- Premium subscription?

No.

Spotify stores all of this

inside

```
Spotify Database
```

Your application works the same way.

---

# Responsibilities

## Google

Google is responsible for

- Identity Verification
- Email Verification
- Password Management

---

## Your Application

Your application is responsible for

- User Profile
- Roles
- Permissions
- Subscription
- Preferences
- Saved Data
- Authentication Session (JWT)

---

# Why MongoDB?

MongoDB stores everything

related to your application.

Example:

```javascript
{
    _id: "...",

    googleId: "118928372938",

    name: "Basak",

    email: "basak@gmail.com",

    avatar: "https://...",

    role: "user",

    isPremium: false,

    playlists: [],

    likedSongs: [],

    createdAt: "...",

    updatedAt: "..."
}
```

Notice

Google only provided

```
name

email

picture
```

Everything else belongs to

your application.

---

# Authentication Flow

```
Google Login

↓

Passport Gets Profile

↓

Find User in MongoDB

↓

Exists?

↓

No ---------- Yes

↓

Create User

↓

Generate JWT

↓

Login Successful
```

---

# Designing the User Model

Create

```
models/User.js
```

---

# Import Mongoose

```javascript
import mongoose from "mongoose";
```

---

# Create Schema

```javascript
const userSchema = new mongoose.Schema({

});
```

A schema defines

how documents look

inside MongoDB.

Think of it as the blueprint

for your collection.

---

# Complete Schema

```javascript
const userSchema = new mongoose.Schema({

    googleId: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    avatar: {
        type: String
    },

    role: {
        type: String,
        default: "user"
    }

},
{
    timestamps: true
});
```

Let's understand every field.

---

# googleId

```javascript
googleId:{

type:String,

required:true,

unique:true

}
```

Google assigns every account

a unique ID.

Example

```
118928372938
```

Even if the user changes

- Name
- Email
- Profile Picture

their Google ID remains the same.

That's why we store it.

---

# Why Not Use Email?

Imagine

```
abc@gmail.com
```

becomes

```
xyz@gmail.com
```

The email changes.

But

```
googleId
```

doesn't.

It's the safest way

to identify a Google account.

---

# name

```javascript
name:{

type:String,

required:true

}
```

Stores the user's display name.

Example

```
Basak Pramanik
```

---

# email

```javascript
email:{

type:String,

required:true,

unique:true

}
```

Used for

- Contact
- Notifications
- Account Recovery
- Display

Even though Google gives us the email,

we save it

because our application may need it later.

---

# avatar

```javascript
avatar:{

type:String

}
```

Stores the user's profile picture.

Example

```
https://lh3.googleusercontent.com/...
```

Later,

you can display it in your UI.

---

# role

```javascript
role:{

type:String,

default:"user"

}
```

Google doesn't know

who should be

```
Admin

Moderator

User
```

Only your application knows.

Examples

```
Admin

User

Premium

Instructor
```

---

# timestamps

```javascript
{
timestamps:true
}
```

Mongoose automatically adds

```javascript
createdAt

updatedAt
```

Example

```javascript
{

createdAt:

2026-07-21T10:20:30Z,

updatedAt:

2026-07-21T10:20:30Z

}
```

Very useful

for analytics

and account management.

---

# Export Model

```javascript
const User = mongoose.model(
"User",
userSchema
);

export default User;
```

Now

you can use

```javascript
User.find()

User.create()

User.findOne()
```

anywhere in your application.

---

# Complete File

```javascript
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
    googleId:{
        type:String,
        required:true,
        unique:true
    },

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    avatar:{
        type:String
    },

    role:{
        type:String,
        default:"user"
    }

},
{
    timestamps:true
}
);

const User = mongoose.model(
"User",
userSchema
);

export default User;
```

---

# Future Growth

Today

our User model is small.

Tomorrow

you can easily add

```javascript
phone

address

bio

skills

theme

language

notifications

subscription

lastLogin
```

without changing

Google Authentication.

That's why keeping your own database is important.

---

# Common Mistakes

## Depending Only on Google

❌ Wrong

```
Use profile everywhere.
```

If Google changes its response or the user revokes access, your application loses important information.

---

## Not Storing `googleId`

Always save the Google ID.

It's the most reliable identifier for Google accounts.

---

## Hardcoding Roles

Don't assume everyone is an admin.

Use

```javascript
default:"user"
```

and update roles only when needed.

---

## Forgetting `unique:true`

Without it,

duplicate users can be created.

---

# Best Practices

✔ Save the Google ID.

✔ Save the email.

✔ Store application-specific data in MongoDB.

✔ Use `timestamps`.

✔ Add roles for authorization.

✔ Keep the schema simple initially and extend it as your application grows.

---

# 📝 Summary

In this chapter, you learned:

- Why Google Authentication alone isn't enough.
- Why every application needs its own User collection.
- How to design a User schema.
- Why `googleId` is the primary identifier.
- Why we store Google data in MongoDB.

Your application now has a place to store and manage its own users.

---

# 🎤 Interview Questions

### 1. Why do we need a database if Google already authenticates users?

Google only verifies the user's identity. A database is needed to store application-specific information such as roles, preferences, subscriptions, and relationships.

---

### 2. Why do we store `googleId`?

Because it is a unique and stable identifier for a Google account, even if the user's name or email changes.

---

### 3. Why do we store the user's email if Google already provides it?

The application may use the email for notifications, communication, account recovery, and displaying user information.

---

### 4. What is the purpose of `timestamps: true`?

It automatically adds `createdAt` and `updatedAt` fields, making it easier to track when documents were created and modified.

---

### 5. Why do we include a `role` field?

The role determines what a user can do inside the application. Google authenticates users but does not manage application-specific authorization.

---

# 🚀 What's Next?

In **Chapter 5 – Part 2**, we'll connect MongoDB and implement the real production flow:

- Connect MongoDB with Mongoose
- Find existing users using `User.findOne()`
- Create new users using `User.create()`
- Update the Passport Verify Callback
- Handle database errors properly
- Understand why we return `done(null, user)` instead of `done(null, profile)`

# 🔐 Chapter 5 - Database Integration & JWT Authentication
# Part 2 - Connecting MongoDB & Managing Users

> **"Google verifies the user's identity. Our database decides whether this user already exists or needs to be created."**

In the previous chapter, we designed our `User` model.

Now, we'll connect MongoDB and integrate it into Passport's authentication flow.

---

# 📖 Table of Contents

- Learning Objectives
- Connecting MongoDB
- Creating Database Configuration
- Connecting to MongoDB
- Importing the Database
- Understanding the Verify Callback
- Finding Existing Users
- Creating a New User
- Returning the User
- Complete Verify Callback
- Error Handling
- Complete Authentication Flow
- Common Mistakes
- Best Practices
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you'll understand:

- How to connect MongoDB using Mongoose.
- How to find existing users.
- How to create new users.
- How Passport integrates with MongoDB.
- Why we return a database user instead of Google's profile.

---

# Why Connect MongoDB?

Currently,

our Verify Callback looks like this:

```javascript
(accessToken, refreshToken, profile, done) => {

    return done(null, profile);

}
```

This works for learning.

But it has one big problem.

Every login creates only a temporary user.

Nothing is stored.

When the user logs in again,

your application starts from scratch.

---

# What We Actually Want

Instead of

```
Google Profile

↓

Login
```

We want

```
Google Profile

↓

Search MongoDB

↓

User Exists?

↓

Yes ---------- No

↓

Return User

Create User

↓

Return User
```

Now our application remembers every user.

---

# Step 1 - Install Mongoose

```bash
npm install mongoose
```

Mongoose helps us communicate with MongoDB.

It allows us to:

- Create Schemas
- Create Models
- Insert Data
- Read Data
- Update Data
- Delete Data

---

# Project Structure

```
google-auth-demo/

│── config/
│      ├── passport.js
│      └── db.js

│── models/
│      └── User.js

│── index.js
```

---

# Step 2 - Create Database Configuration

Create

```
config/db.js
```

---

# Code

```javascript
import mongoose from "mongoose";

const connectDB = async () => {

    try{

        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log("MongoDB Connected");

    }

    catch(error){

        console.log(error);

        process.exit(1);

    }

};

export default connectDB;
```

---

# Understanding the Code

## mongoose.connect()

```javascript
await mongoose.connect(
process.env.MONGO_URI
);
```

This creates a connection between

```
Express

↓

MongoDB
```

Without this,

your models cannot communicate with the database.

---

## Why async/await?

Connecting to MongoDB takes time.

JavaScript shouldn't continue until the connection is established.

So we use

```javascript
await
```

---

## Why try/catch?

Network problems can happen.

Example

- Internet disconnected
- Wrong password
- MongoDB server offline

Instead of crashing unexpectedly,

we catch the error.

---

## Why process.exit(1)?

If the database connection fails,

our application cannot function correctly.

So we stop the server immediately.

```
Connection Failed

↓

Exit Server
```

---

# Step 3 - Environment Variable

Inside

```
.env
```

```text
MONGO_URI=mongodb://127.0.0.1:27017/google-auth
```

or

```
MONGO_URI=your-mongodb-atlas-url
```

Never hardcode the connection string.

---

# Step 4 - Connect Database

Inside

```
index.js
```

```javascript
import connectDB from "./config/db.js";

connectDB();
```

Call it before

```javascript
app.listen()
```

Example

```javascript
dotenv.config();

connectDB();

const app = express();
```

Now your server starts only after attempting a database connection.

---

# Step 5 - Import User Model

Inside

```
config/passport.js
```

```javascript
import User from "../models/User.js";
```

Now Passport can communicate with MongoDB.

---

# The Verify Callback

Current code

```javascript
(accessToken, refreshToken, profile, done) => {

}
```

This is where we'll interact with the database.

---

# Step 6 - Find Existing User

```javascript
let user = await User.findOne({

    googleId: profile.id

});
```

---

# Why Search by googleId?

Google ID never changes.

Example

```
118928372938
```

Even if

- Name changes
- Email changes

Google ID remains the same.

---

# What Does findOne() Return?

If found

```javascript
{

_id:"123",

name:"Basak"

}
```

If not found

```javascript
null
```

---

# Step 7 - User Exists?

```javascript
if(user){

    return done(null,user);

}
```

Meaning

```
User Already Exists

↓

Login Successful

↓

Return User
```

No need to create another account.

---

# Step 8 - Create New User

If

```javascript
user === null
```

Create one.

```javascript
user = await User.create({

    googleId: profile.id,

    name: profile.displayName,

    email: profile.emails[0].value,

    avatar: profile.photos[0].value

});
```

Now MongoDB stores

```javascript
{

googleId:"118928372938",

name:"Basak",

email:"basak@gmail.com",

avatar:"https://..."

}
```

---

# Step 9 - Return the User

```javascript
return done(

null,

user

);
```

Notice

We're NOT returning

```javascript
profile
```

We're returning

```javascript
user
```

---

# Why?

Because

```
profile

↓

Google Data
```

while

```
user

↓

Our Database
```

Our database user can contain

- Role
- Subscription
- Preferences
- Playlists
- Notifications

Google knows none of these.

---

# Complete Verify Callback

```javascript
async (
accessToken,
refreshToken,
profile,
done
) => {

try{

let user = await User.findOne({

googleId:profile.id

});

if(user){

return done(null,user);

}

user = await User.create({

googleId:profile.id,

name:profile.displayName,

email:profile.emails[0].value,

avatar:profile.photos[0].value

});

return done(null,user);

}

catch(error){

return done(error,null);

}

}
```

---

# Authentication Flow

```
Google Login

↓

Passport Gets Profile

↓

Find User

↓

Exists?

↓

Yes -------- No

↓

Return User

↓

Create User

↓

Return User

↓

req.user = user
```

Notice

Now

```
req.user
```

contains

YOUR database user

instead of Google's profile.

---

# Error Handling

Always wrap database operations inside

```javascript
try{

}

catch(error){

done(error,null);

}
```

Never allow database errors to crash Passport.

---

# Common Mistakes

## Searching by Email Instead of googleId

Emails can change.

Google ID is permanent.

---

## Returning profile

Learning

```javascript
done(null,profile);
```

Production

```javascript
done(null,user);
```

Always return your own user document.

---

## Creating Duplicate Users

Always search first.

```javascript
findOne()

↓

create()
```

Never create blindly.

---

## Forgetting await

Wrong

```javascript
User.findOne(...)
```

Correct

```javascript
await User.findOne(...)
```

---

# Best Practices

✔ Use async/await.

✔ Handle database errors.

✔ Search before creating.

✔ Store only required Google fields.

✔ Return your own database user.

---

# 📝 Summary

In this chapter, you learned:

- How to connect MongoDB.
- How to create a reusable database connection.
- How Passport searches for existing users.
- How new users are created.
- Why we return our database user instead of Google's profile.
- How `req.user` now represents your application's user.

Your authentication system now persists users across logins.

---

# 🎤 Interview Questions

### 1. Why do we use `User.findOne()` before `User.create()`?

To avoid creating duplicate user accounts. We first check if a user with the same `googleId` already exists.

---

### 2. Why do we search using `googleId` instead of `email`?

Because `googleId` is a stable, unique identifier that doesn't change, while a user may change their email address.

---

### 3. Why do we return `done(null, user)` instead of `done(null, profile)`?

Because `user` is our application's database record. It can include roles, permissions, preferences, and other application-specific information that the Google profile doesn't contain.

---

### 4. Why is the Verify Callback marked `async`?

Because database operations like `findOne()` and `create()` are asynchronous and return Promises.

---

### 5. Why should we wrap database operations in `try/catch`?

To handle database errors gracefully and pass them to Passport using `done(error, null)` instead of crashing the application.

---

# 🚀 What's Next?

In **Chapter 5 – Part 3**, we'll dive deep into **JWT (JSON Web Token)**.

You'll learn:

- What JWT is
- Why we generate our own JWT
- Structure of a JWT (Header, Payload, Signature)
- `jwt.sign()`
- Secret Keys
- Expiration Time
- How JWT keeps users logged in
- Why JWT is different from Google's Access Token

# 🔐 Chapter 5 - Database Integration & JWT Authentication
# Part 4 - HTTP-only Cookies & Secure Authentication

> **"Generating a JWT isn't enough. You must deliver it securely to the browser."**

After successfully authenticating the user, our backend creates a JWT.

Now the question is:

**Where should we store this JWT?**

This chapter answers that question.

---

# 📖 Table of Contents

- Learning Objectives
- Why Store JWT?
- Different Ways to Store JWT
- Why HTTP-only Cookies?
- What is a Cookie?
- How Cookies Work
- Sending JWT Using Cookies
- Understanding `res.cookie()`
- Cookie Options
- HTTP-only
- Secure
- SameSite
- maxAge
- Complete Login Response
- Authentication Flow
- Common Mistakes
- Best Practices
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you'll understand:

- Why cookies are used.
- What HTTP-only cookies are.
- Why they are safer than localStorage.
- How Express sends cookies.
- What every cookie option means.
- How browsers automatically send cookies.

---

# The Problem

After login

our backend generates

```
JWT
```

Example

```javascript
const token = jwt.sign(...);
```

Now...

Where should this token go?

---

# Possible Options

Option 1

```
localStorage
```

Option 2

```
sessionStorage
```

Option 3

```
HTTP-only Cookie
```

Modern applications usually prefer

```
HTTP-only Cookie
```

for authentication.

---

# What is a Cookie?

A cookie is a small piece of data

stored by the browser.

Example

```
Browser

↓

Cookie

↓

token=eyJhbGc...
```

Whenever the browser sends another request,

it automatically includes the cookie.

---

# Authentication Flow

```
Google Login

↓

Backend Generates JWT

↓

Backend Sends Cookie

↓

Browser Stores Cookie

↓

Future Requests

↓

Browser Automatically Sends Cookie

↓

Backend Verifies JWT
```

Notice

The frontend doesn't have to manually attach the JWT.

---

# Sending Cookie

Express provides

```javascript
res.cookie()
```

Syntax

```javascript
res.cookie(

name,

value,

options

);
```

---

# Example

```javascript
res.cookie(

"token",

token,

{

httpOnly:true,

secure:false,

sameSite:"lax",

maxAge:7*24*60*60*1000

}

);
```

Let's understand every option.

---

# Cookie Name

```javascript
"token"
```

Later

you can read it using

```javascript
req.cookies.token
```

---

# Cookie Value

```javascript
token
```

This is the JWT

generated earlier.

Example

```
eyJhbGcOiJIUzI1Ni...
```

---

# httpOnly

```javascript
httpOnly:true
```

This is the most important option.

It prevents JavaScript from accessing the cookie.

Example

Wrong

```javascript
document.cookie
```

Cannot read

```
HTTP-only Cookie
```

This protects against

```
XSS

(Cross Site Scripting)
```

---

# Without HTTP-only

Imagine

someone injects

malicious JavaScript

into your website.

The script could do

```javascript
localStorage.getItem("token")
```

and steal the JWT.

With

```javascript
httpOnly:true
```

this becomes impossible.

---

# secure

```javascript
secure:true
```

Meaning

Only send this cookie

over

```
HTTPS
```

Never over HTTP.

---

# Development vs Production

Development

```javascript
secure:false
```

Production

```javascript
secure:true
```

Because localhost usually doesn't use HTTPS.

---

# sameSite

```javascript
sameSite:"lax"
```

Controls when browsers send cookies.

Options

```
strict

lax

none
```

---

# strict

```
Highest Security
```

Cookie is only sent

from the same website.

---

# lax

Balanced option.

Suitable for

most authentication systems.

Recommended for many web applications.

---

# none

Allows cross-site cookies.

Requires

```javascript
secure:true
```

Used when frontend and backend are on different domains.

---

# maxAge

```javascript
maxAge:7*24*60*60*1000
```

Meaning

```
7 Days
```

After that

the browser removes the cookie.

---

# Complete Login Response

After Google Login

```javascript
const token = jwt.sign(

{

id:user._id,

role:user.role

},

process.env.JWT_SECRET,

{

expiresIn:"7d"

}

);

res.cookie(

"token",

token,

{

httpOnly:true,

secure:false,

sameSite:"lax",

maxAge:7*24*60*60*1000

}

);

res.status(200).json({

message:"Login Successful",

user

});
```

---

# What Happens?

```
Backend

↓

Generate JWT

↓

Set Cookie

↓

Send Response

↓

Browser Stores Cookie
```

The browser now remembers

the user.

---

# Future Request

Example

```
GET /profile
```

Browser automatically sends

```
Cookie

↓

token=eyJhbGc...
```

No need to manually attach the JWT.

---

# How Does Backend Read It?

Using

```javascript
req.cookies.token
```

Example

```javascript
const token = req.cookies.token;
```

That's why

we install

```bash
npm install cookie-parser
```

and use

```javascript
app.use(cookieParser());
```

---

# Authentication Lifecycle

```
User Login

↓

JWT Created

↓

Cookie Sent

↓

Browser Stores Cookie

↓

Profile Request

↓

Cookie Sent Automatically

↓

JWT Verified

↓

User Authenticated
```

---

# Why Not localStorage?

| localStorage | HTTP-only Cookie |
|--------------|------------------|
| Accessible from JavaScript | Not accessible from JavaScript |
| Vulnerable to XSS | Better protected from XSS |
| Must manually attach token | Browser sends automatically |
| Common in simple demos | Preferred in production |

---

# Common Mistakes

## Forgetting cookie-parser

Without

```javascript
app.use(cookieParser());
```

this fails

```javascript
req.cookies.token
```

---

## secure:true on localhost

If you're using

```
HTTP
```

during development

cookies won't be sent.

Use

```javascript
secure:false
```

locally.

---

## Forgetting sameSite

Modern browsers may block cookies

without an appropriate

```
sameSite
```

configuration.

---

## Returning JWT in JSON

Avoid

```javascript
res.json({

token

});
```

for browser-based authentication.

Prefer HTTP-only cookies.

---

# Best Practices

✔ Use HTTP-only cookies.

✔ Enable `secure:true` in production.

✔ Use `sameSite` correctly.

✔ Set an expiration time.

✔ Store only JWT inside the cookie.

✔ Never expose JWT to frontend JavaScript.

---

# 📝 Summary

In this chapter, you learned:

- Why cookies are used.
- What HTTP-only cookies are.
- How `res.cookie()` works.
- What `httpOnly`, `secure`, `sameSite`, and `maxAge` mean.
- Why browsers automatically send cookies.
- Why HTTP-only cookies are preferred for authentication.

Your application can now securely deliver JWTs to the browser.

---

# 🎤 Interview Questions

### 1. Why do we use HTTP-only cookies?

HTTP-only cookies prevent JavaScript from accessing the JWT, reducing the risk of XSS attacks.

---

### 2. What does `secure:true` do?

It ensures the cookie is only sent over HTTPS connections.

---

### 3. What is the purpose of `sameSite`?

It controls when browsers send cookies with cross-site requests, helping protect against CSRF attacks.

---

### 4. Why do we use `maxAge`?

It defines how long the browser should keep the cookie before automatically deleting it.

---

### 5. Why are HTTP-only cookies generally preferred over localStorage for authentication?

Because HTTP-only cookies are not accessible through JavaScript, making them more resistant to XSS-based token theft.

---

# 🚀 What's Next?

In **Chapter 5 – Part 5**, we'll build an **Authentication Middleware** that:

- Reads the JWT from cookies
- Verifies it using `jwt.verify()`
- Finds the user in MongoDB
- Attaches the user to `req.user`
- Protects private routes like `/profile`, `/dashboard`, and `/settings`

# 🔐 Chapter 5 - Database Integration & JWT Authentication
# Part 5 - Authentication Middleware & Protected Routes

> **"Generating a JWT is only half the job. Every protected request must verify that JWT before allowing access."**

In this chapter, we'll build authentication middleware that verifies JWTs and protects our API routes.

---

# 📖 Table of Contents

- Learning Objectives
- Why Do We Need Authentication Middleware?
- What is Middleware?
- Authentication Flow
- Creating Authentication Middleware
- Reading JWT from Cookies
- Verifying JWT
- Finding the User
- Attaching User to Request
- Protecting Routes
- Handling Errors
- Complete Authentication Flow
- Common Mistakes
- Best Practices
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you'll understand:

- What authentication middleware is.
- How JWT verification works.
- How protected routes work.
- Why `req.user` is used.
- How to reject unauthorized users.

---

# The Problem

Imagine a user logs in successfully.

Your backend generates a JWT.

Everything works.

Now the user requests

```
GET /profile
```

How does your server know

that this request belongs to an authenticated user?

Without verification,

anyone could call

```
GET /profile
```

and access protected data.

---

# Solution

Every protected request must include

```
JWT
```

The backend verifies it before allowing access.

---

# Authentication Flow

```
User Login

↓

JWT Generated

↓

Cookie Stored

↓

GET /profile

↓

Read Cookie

↓

Verify JWT

↓

User Found

↓

Access Granted
```

---

# What is Middleware?

Middleware is a function that runs

before your route handler.

Example

```
Request

↓

Authentication Middleware

↓

Route Handler

↓

Response
```

If authentication fails,

the request never reaches the route.

---

# Project Structure

```
middleware/

└── auth.middleware.js
```

---

# Import Packages

```javascript
import jwt from "jsonwebtoken";
import User from "../models/User.js";
```

---

# Creating Authentication Middleware

```javascript
const authMiddleware = async (req, res, next) => {

    try{

    }
    catch(error){

    }

}
```

Why async?

Because we'll access MongoDB.

---

# Step 1 - Read Cookie

Earlier,

we stored our JWT inside an HTTP-only cookie.

Read it like this:

```javascript
const token = req.cookies.token;
```

Example

```
Cookies

↓

token=eyJhbGc...
```

---

# Step 2 - Token Exists?

```javascript
if(!token){

    return res.status(401).json({

        message:"Unauthorized"

    });

}
```

Meaning

```
No Token

↓

Reject Request
```

Status Code

```
401 Unauthorized
```

---

# Step 3 - Verify JWT

```javascript
const decoded = jwt.verify(

    token,

    process.env.JWT_SECRET

);
```

---

# What Does verify() Do?

It checks

- Signature
- Expiration
- Secret Key

If everything is correct,

it returns

```javascript
decoded
```

Example

```javascript
{
    id:"66af5c2d",
    role:"user",
    iat:1721540000,
    exp:1722144800
}
```

---

# What Happens if JWT is Invalid?

Example

```
Wrong Secret

Expired Token

Modified Token
```

Then

```javascript
jwt.verify()
```

throws an error.

That's why we use

```
try/catch
```

---

# Step 4 - Find User

```javascript
const user = await User.findById(

    decoded.id

);
```

Why?

JWT only stores

```
User ID
```

To get complete user information,

we query MongoDB.

---

# Step 5 - User Exists?

```javascript
if(!user){

    return res.status(404).json({

        message:"User not found"

    });

}
```

Maybe

- Account deleted
- Database reset

Always verify.

---

# Step 6 - Attach User

```javascript
req.user = user;
```

Now every route

can access

```javascript
req.user
```

Example

```javascript
console.log(req.user.name);
```

Output

```
Basak
```

---

# Step 7 - Continue

```javascript
next();
```

This tells Express

```
Authentication Successful

↓

Continue
```

Without

```javascript
next();
```

the request stops forever.

---

# Complete Middleware

```javascript
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const authMiddleware = async (req,res,next)=>{

    try{

        const token = req.cookies.token;

        if(!token){

            return res.status(401).json({

                message:"Unauthorized"

            });

        }

        const decoded = jwt.verify(

            token,

            process.env.JWT_SECRET

        );

        const user = await User.findById(

            decoded.id

        );

        if(!user){

            return res.status(404).json({

                message:"User not found"

            });

        }

        req.user = user;

        next();

    }

    catch(error){

        return res.status(401).json({

            message:"Invalid Token"

        });

    }

}

export default authMiddleware;
```

---

# Protecting Routes

Example

```javascript
import authMiddleware from "../middleware/auth.middleware.js";

app.get(

"/profile",

authMiddleware,

(req,res)=>{

    res.json({

        user:req.user

    });

}
);
```

Notice

```
Request

↓

authMiddleware

↓

Profile Route
```

If authentication fails,

the route never executes.

---

# Protected Route Flow

```
Browser

↓

GET /profile

↓

Cookie

↓

Authentication Middleware

↓

JWT Verified

↓

User Found

↓

req.user

↓

Profile Route

↓

Response
```

---

# Another Example

```javascript
app.get(

"/dashboard",

authMiddleware,

(req,res)=>{

    res.send(

        `Welcome ${req.user.name}`

    );

}
);
```

---

# Why Store User in req.user?

Imagine

```
10 Routes
```

Without

```
req.user
```

Every route would need

```javascript
User.findById(...)
```

again.

Middleware does it once.

Every route reuses it.

---

# Common Mistakes

## Forgetting cookie-parser

Without

```javascript
app.use(cookieParser());
```

this fails

```javascript
req.cookies.token
```

---

## Forgetting next()

Wrong

```javascript
req.user=user;
```

The request hangs.

Always call

```javascript
next();
```

---

## Trusting JWT Alone

JWT tells you

who the user is.

Still verify

that the user exists

inside MongoDB.

---

## Returning Sensitive Data

Avoid

```javascript
res.json(user);
```

if your user document contains sensitive fields.

Instead

return only required fields.

---

# Best Practices

✔ Verify every JWT.

✔ Store only user ID inside JWT.

✔ Fetch the latest user from MongoDB.

✔ Attach user to `req.user`.

✔ Always handle JWT errors.

✔ Return proper HTTP status codes.

---

# 📝 Summary

In this chapter, you learned:

- Why authentication middleware is needed.
- How JWT verification works.
- How to protect API routes.
- Why `req.user` is useful.
- How unauthorized users are rejected.

Your application can now protect private resources using JWT authentication.

---

# 🎤 Interview Questions

### 1. Why do we need authentication middleware?

Authentication middleware verifies the user's JWT before allowing access to protected routes.

---

### 2. What does `jwt.verify()` do?

It verifies the JWT's signature, checks its expiration time, and returns the decoded payload if the token is valid.

---

### 3. Why do we fetch the user from MongoDB after verifying the JWT?

The JWT usually contains only minimal information (such as the user ID). Fetching the latest user ensures the account still exists and provides current user data.

---

### 4. What is the purpose of `req.user`?

`req.user` stores the authenticated user's information so downstream route handlers can access it without querying the database again.

---

### 5. What happens if `next()` is not called?

The request never reaches the next middleware or route handler, causing it to hang.

---

# 🚀 What's Next?

In **Chapter 5 – Part 6**, we'll complete the authentication system by implementing:

- Logout
- Clearing HTTP-only cookies
- Complete Login & Logout Flow
- Production Authentication Architecture
- Token Expiration Handling
- Security Best Practices
- Common Production Mistakes

# 🔐 Chapter 5 - Database Integration & JWT Authentication
# Part 6 - Logout, Complete Authentication Flow & Production Best Practices

> **"Authentication doesn't end with login. A complete system also knows how to log users out securely and protect the entire authentication lifecycle."**

In this chapter, we'll complete our authentication system by implementing logout, understanding the complete authentication lifecycle, and learning production best practices.

---

# 📖 Table of Contents

- Learning Objectives
- Why Logout is Important
- How Logout Works
- Creating Logout Route
- Clearing Cookies
- Complete Authentication Flow
- Token Expiration
- Authentication Architecture
- Production Best Practices
- Common Mistakes
- Interview Questions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you'll understand:

- How logout works.
- Why clearing cookies logs users out.
- The complete authentication lifecycle.
- Production authentication architecture.
- Best practices used in real-world applications.

---

# Why Do We Need Logout?

Imagine

```
User

↓

Login

↓

Uses Application

↓

Leaves Computer
```

If the JWT cookie still exists,

another person could use the same browser.

Logout removes the authentication token.

---

# Authentication Lifecycle

```
Login

↓

JWT Generated

↓

Cookie Stored

↓

Protected Routes

↓

Logout

↓

Cookie Deleted

↓

Authentication Ends
```

---

# How Logout Works

Many beginners think

```
Logout

↓

Delete JWT from Server
```

That's incorrect.

Remember

JWT is stateless.

The server doesn't store it.

The browser does.

So logout simply means

```
Delete Cookie

↓

Browser Can't Send JWT

↓

Authentication Ends
```

---

# Creating Logout Route

```javascript
app.get("/logout",(req,res)=>{

});
```

---

# Clearing Cookie

Express provides

```javascript
res.clearCookie()
```

Example

```javascript
res.clearCookie("token");
```

This removes

```
token
```

from the browser.

---

# Complete Logout Route

```javascript
app.get("/logout",(req,res)=>{

    res.clearCookie("token");

    res.status(200).json({

        message:"Logout Successful"

    });

});
```

---

# What Happens?

```
Browser

↓

Logout Request

↓

Backend

↓

Delete Cookie

↓

Browser Removes Cookie

↓

Future Requests

↓

No JWT

↓

Unauthorized
```

---

# After Logout

User requests

```
GET /profile
```

Browser sends

```
No Cookie
```

Authentication middleware checks

```javascript
req.cookies.token
```

Result

```javascript
401 Unauthorized
```

Logout complete.

---

# Complete Authentication Flow

```
User

↓

Click Login

↓

Google Authentication

↓

Passport Strategy

↓

Google Returns Profile

↓

Find User in MongoDB

↓

User Exists?

↓

No ------------ Yes

↓

Create User

↓

Generate JWT

↓

Store JWT in HTTP-only Cookie

↓

Browser Stores Cookie

↓

Future Requests

↓

Authentication Middleware

↓

Verify JWT

↓

Find User

↓

req.user

↓

Protected Route

↓

Logout

↓

Clear Cookie

↓

Authentication Ends
```

---

# Authentication Architecture

```
Browser

↓

Google Login

↓

Backend

↓

Passport

↓

Google

↓

Profile

↓

MongoDB

↓

JWT

↓

HTTP-only Cookie

↓

Browser

↓

Protected API

↓

Authentication Middleware

↓

MongoDB

↓

Response
```

---

# Token Expiration

Suppose

```
expiresIn:"7d"
```

After 7 days

```
JWT Expires
```

Next request

↓

```javascript
jwt.verify()
```

throws

```
TokenExpiredError
```

Backend returns

```javascript
401 Unauthorized
```

User logs in again.

---

# Should We Store JWT in Database?

Usually

```
No
```

JWT is stateless.

The server verifies the signature.

No database lookup for the token itself is required.

Only the user lookup is needed.

---

# When Do Applications Store Tokens?

Sometimes

- Refresh Tokens
- Blacklisted Tokens
- Multi-device Sessions

are stored in the database.

Normal access JWTs

usually are not.

---

# Production Authentication Flow

```
Google Login

↓

Passport

↓

MongoDB

↓

JWT

↓

HTTP-only Cookie

↓

Authentication Middleware

↓

Protected APIs

↓

Logout

↓

Clear Cookie
```

---

# Security Checklist

✔ HTTP-only Cookies

✔ HTTPS

✔ Strong JWT Secret

✔ Token Expiration

✔ Verify JWT

✔ Find User

✔ Protected Routes

✔ Logout

✔ Environment Variables

✔ Error Handling

---

# Common Mistakes

## Never Expiring JWT

Wrong

```javascript
jwt.sign(payload,secret);
```

Always use

```javascript
expiresIn
```

---

## Storing Password in JWT

Never do

```javascript
{

password:user.password

}
```

---

## Exposing JWT Secret

Never

```javascript
console.log(process.env.JWT_SECRET);
```

---

## Forgetting Logout

Users should always have

a way to remove authentication.

---

## Returning Entire User Object

Wrong

```javascript
res.json(user);
```

Instead

return only

the required fields.

---

# Best Practices

✔ Generate JWT only after successful authentication.

✔ Use HTTP-only cookies.

✔ Keep JWT payload small.

✔ Always verify JWT.

✔ Clear cookies during logout.

✔ Protect every private route.

✔ Use HTTPS in production.

✔ Store secrets in environment variables.

---

# Production Folder Structure

```
src/

config/
    db.js
    passport.js

controllers/
    auth.controller.js

middleware/
    auth.middleware.js

models/
    User.js

routes/
    auth.routes.js

utils/
    generateToken.js

index.js
```

---

# Complete Authentication Timeline

```
Google Login
      │
      ▼
Passport Authentication
      │
      ▼
Verify Callback
      │
      ▼
Find/Create User
      │
      ▼
Generate JWT
      │
      ▼
Set HTTP-only Cookie
      │
      ▼
Browser Stores Cookie
      │
      ▼
Protected Requests
      │
      ▼
Authentication Middleware
      │
      ▼
Verify JWT
      │
      ▼
Fetch User
      │
      ▼
Access Granted
      │
      ▼
Logout
      │
      ▼
Clear Cookie
      │
      ▼
Authentication Ends
```

---

# 📝 Summary

Congratulations!

You now understand the complete Google Authentication flow used in production applications.

You learned:

- Google OAuth
- Passport.js
- MongoDB Integration
- User Model
- JWT
- HTTP-only Cookies
- Authentication Middleware
- Protected Routes
- Logout
- Production Best Practices

You can now build a complete authentication system for any MERN application.

---

# 🎤 Interview Questions

### 1. How does logout work in a JWT-based authentication system?

Logout usually clears the JWT stored in the browser (commonly an HTTP-only cookie). Since the browser no longer sends the token, protected routes reject future requests.

---

### 2. Does the server store JWTs?

Typically, no. JWT authentication is stateless. The server verifies the token's signature instead of storing the token itself.

---

### 3. What happens when a JWT expires?

`jwt.verify()` throws an error (such as `TokenExpiredError`), the server responds with `401 Unauthorized`, and the user must authenticate again or use a refresh token if the application supports one.

---

### 4. Why are HTTP-only cookies preferred for JWT storage?

Because they are not accessible through JavaScript, which helps reduce the risk of XSS-based token theft.

---

### 5. Why do we still query MongoDB after verifying the JWT?

To ensure the user still exists and to retrieve the latest user data, such as updated roles or account status.

---

# 🚀 What's Next?

Congratulations! 🎉

You've completed a production-ready Google Authentication system.

From here, you can explore advanced authentication topics such as:

- Refresh Tokens
- Access Token Rotation
- Role-Based Access Control (RBAC)
- Email & Password Authentication
- Password Reset via Email
- Multi-Factor Authentication (MFA)
- Session Management
- OAuth with GitHub, Facebook, and Microsoft