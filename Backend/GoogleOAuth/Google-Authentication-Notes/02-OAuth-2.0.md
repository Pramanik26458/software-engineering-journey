# 🔐 Chapter 2 - OAuth 2.0 Explained

> **"OAuth 2.0 is one of the most widely used authorization frameworks in the world. Every time you click 'Continue with Google', 'Login with GitHub', or 'Sign in with Facebook', OAuth 2.0 is working behind the scenes."**

---

# 📖 Table of Contents

- Introduction
- What is OAuth 2.0?
- Why OAuth Was Created
- Problems with Traditional Login
- Understanding the Password Sharing Problem
- Real-Life Analogy
- OAuth Terminology
  - Resource Owner
  - Client
  - Authorization Server
  - Resource Server
- Why OAuth is Secure
- Common Misconceptions
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you will be able to:

- Understand what OAuth 2.0 is.
- Explain why OAuth was created.
- Describe the password-sharing problem.
- Identify the four main OAuth participants.
- Understand why Google Authentication uses OAuth.
- Answer common OAuth interview questions.

---

# What is OAuth 2.0?

OAuth (Open Authorization) is an **authorization framework** that allows a third-party application to access a user's information **without asking for their password**.

In simple words,

> OAuth allows users to give limited access to their data without sharing their login credentials.

---

## Simple Definition

OAuth is a secure way for one application to access another application's resources on behalf of a user.

Instead of sharing passwords,

the user grants permission through a trusted provider like Google.

---

# Why Was OAuth Created?

Imagine every website asked for your Google password directly.

Example:

You visit an online note-taking app.

The app says:

> Enter your Gmail email and password.

Would you trust it?

Probably not.

Even if you trusted the app,

how would you know whether it stores your password securely?

This creates a huge security risk.

---

# The Password Sharing Problem

Let's understand the biggest problem OAuth solves.

Imagine a website called:

```
Super Notes
```

It wants access to your Google Drive.

Without OAuth,

the website might ask for:

```
Gmail Email

Password
```

You enter your credentials.

Now the website knows:

- Your Gmail password
- Your email
- Everything associated with your Google account

If the website is hacked,

your Google account is also at risk.

This is extremely dangerous.

---

# Traditional Login Architecture

```
User
 │
 ▼
Enter Email
 │
 ▼
Enter Password
 │
 ▼
Application
 │
 ▼
Stores Password
 │
 ▼
Verifies Password
 │
 ▼
Login Successful
```

Notice something important.

The application stores your password.

Even if it stores only a hashed password,

it is still responsible for:

- Password reset
- Password security
- Password recovery
- Account lock
- Multi-factor authentication
- Detecting suspicious logins

Managing passwords securely is difficult and expensive.

---

# The OAuth Solution

Instead of asking for your password,

the application redirects you to Google.

```
Application

↓

Redirect User

↓

Google Login Page

↓

User Enters Password

↓

Google Verifies Identity

↓

Google Asks:

"Do you want to allow this application?"

↓

User Clicks Allow

↓

Google Sends Permission

↓

Application Logs User In
```

Notice something amazing.

The application never sees your password.

Only Google knows it.

This is why OAuth is much more secure.

---

# Real-Life Analogy

Imagine you live in a gated apartment.

A delivery person arrives.

Instead of giving them your house keys,

you tell the security guard:

> Allow this person to deliver my package.

The security guard verifies the delivery person.

The delivery person completes the delivery.

Then leaves.

At no point did you hand over your house keys.

OAuth works exactly like this.

Google is the security guard.

---

# Why Is OAuth Safer?

OAuth provides several security benefits.

### The application never sees your password.

Instead,

Google handles authentication.

---

### Limited Access

Applications only receive the permissions they request.

Example:

```
Read Email

Read Profile

Access Calendar
```

If an application only needs your email,

it cannot automatically access your Google Drive.

---

### You Can Revoke Access

Suppose you no longer trust an application.

You can simply remove its access from your Google Account settings.

No password change is required.

---

### Better Security

Google provides:

- Two-Factor Authentication
- Suspicious Login Detection
- Device Verification
- Password Protection
- Security Alerts

Your application benefits from Google's security infrastructure.

---

# OAuth Participants

OAuth involves four important participants.

Understanding these is extremely important.

---

## 1. Resource Owner

The Resource Owner is the person who owns the data.

Usually,

this is the user.

Example:

You.

Your Google account belongs to you.

Therefore,

you are the Resource Owner.

---

## 2. Client

The Client is the application requesting access.

Example:

Moodify

Portfolio Website

Notes Application

Chat Application

If your application wants access to a user's Google profile,

your application is the Client.

---

## 3. Authorization Server

The Authorization Server verifies the user's identity.

Example:

Google

GitHub

Facebook

Microsoft

The Authorization Server asks:

> Is this really the user?

If yes,

it grants permission.

---

## 4. Resource Server

The Resource Server stores the protected resources.

Examples include:

- Google Drive
- Gmail
- Google Calendar
- Google Photos

The Resource Server only shares data after receiving a valid access token.

---

# OAuth Participants Diagram

```
                    Resource Owner
                         (User)
                            │
                            │
                            ▼
                    Authorization Server
                          (Google)
                            │
          Grants Permission │
                            ▼
                        Access Token
                            │
                            ▼
             Client (Your Application)
                            │
                            ▼
                   Resource Server
                  (Google APIs)
```

---

# Important Observation

Many beginners think Google Authentication means Google logs users into their application.

That's not exactly true.

Google only verifies the user's identity.

Your application still needs to:

- Create a user account.
- Store user details.
- Generate JWT.
- Manage sessions.
- Protect routes.

Google is responsible for Authentication.

Your application is responsible for Authorization and user management.

---

# Common Misconceptions

## ❌ OAuth is Authentication

Not exactly.

OAuth is an **Authorization Framework**.

It was originally designed to allow applications to access resources on behalf of a user.

When combined with **OpenID Connect (OIDC)**, it also supports Authentication.

Google Sign-In uses **OAuth 2.0 + OpenID Connect**.

We'll learn about OpenID Connect later in this chapter.

---

## ❌ OAuth Replaces JWT

No.

OAuth and JWT solve different problems.

OAuth helps obtain permission.

JWT is commonly used by your application to maintain the user's login session after authentication.

---

# Key Takeaways

- OAuth means Open Authorization.
- OAuth allows applications to access resources without sharing passwords.
- Google never shares your password with third-party applications.
- OAuth involves four participants:
  - Resource Owner
  - Client
  - Authorization Server
  - Resource Server
- OAuth provides secure delegated access.
- Google Authentication is built on OAuth 2.0 and OpenID Connect.

---

# 📝 Summary

In this part, you learned:

- What OAuth 2.0 is.
- Why OAuth was created.
- The problems with traditional password-based login.
- How OAuth solves the password-sharing problem.
- The four main OAuth participants.
- Why OAuth is considered more secure than asking users for passwords directly.

These concepts form the foundation for understanding the complete OAuth flow, which we'll explore in the next part.

---

# 🎤 Interview Questions

## 1. What is OAuth 2.0?

OAuth 2.0 is an authorization framework that allows third-party applications to access user resources without sharing the user's password.

---

## 2. Why was OAuth created?

OAuth was created to eliminate the need for users to share their passwords with third-party applications while still allowing those applications to access specific resources.

---

## 3. Does OAuth share the user's password with the application?

No. The user's password is only entered on the Authorization Server (e.g., Google). The third-party application never sees or stores the password.

---

## 4. Who is the Resource Owner in OAuth?

The Resource Owner is the user who owns the protected resources, such as their Google account or Google Drive data.

---

## 5. What is the role of the Authorization Server?

The Authorization Server authenticates the user, obtains their consent, and issues tokens that the client application can use.

---

## 6. Is OAuth an Authentication protocol?

OAuth is primarily an authorization framework. Authentication is typically handled by OpenID Connect, which builds on top of OAuth 2.0.

---

# 🚀 What's Next?

In **Part 2**, we'll dive into the **OAuth 2.0 Authorization Code Flow**, covering:

- Authorization Code
- Redirect URI
- Client ID
- Client Secret
- Access Token
- Refresh Token
- ID Token
- Complete request-response flow
- How Google Authentication works step by step

# 🔐 Chapter 2 - OAuth 2.0 Explained
# Part 2 - OAuth Authorization Code Flow

> **"When you click 'Continue with Google', what exactly happens behind the scenes?"**

This is one of the most frequently asked interview questions.

In this chapter, we'll trace every request from your browser to Google's server and back.

---

# 📖 Table of Contents

- OAuth Authorization Code Flow
- Step-by-Step Flow
- Client ID
- Client Secret
- Redirect URI
- Authorization Code
- Access Token
- Refresh Token
- ID Token
- Complete Request Flow
- Summary

---

# 🎯 Learning Objectives

After completing this chapter, you will be able to:

- Explain the complete Google OAuth flow.
- Understand every request exchanged.
- Explain the purpose of each OAuth component.
- Understand why multiple tokens exist.
- Answer OAuth interview questions confidently.

---

# OAuth Authorization Code Flow

OAuth supports multiple flows.

The most secure and commonly used flow for server-side web applications is:

> **Authorization Code Flow**

This is the flow used by:

- Google Login
- GitHub Login
- Microsoft Login
- Facebook Login

and many other providers.

---

# High-Level Flow

```

User
│
▼
Click "Continue with Google"
│
▼
Application
│
▼
Redirect to Google
│
▼
Google Login
│
▼
User Gives Permission
│
▼
Google Sends Authorization Code
│
▼
Backend Exchanges Code
│
▼
Google Sends Tokens
│
▼
Application Creates JWT
│
▼
User Logged In

```

Notice something.

Google never sends your password.

Only a temporary Authorization Code.

---

# Step 1 - User Clicks Login

Imagine you visit:

```

https://moodify.com

```

You click

```

Continue with Google

```

Your browser sends a request to your backend.

```

GET /auth/google

```

---

# What Happens in Express?

Your route looks like:

```javascript
app.get(
"/auth/google",
passport.authenticate("google",{
scope:["profile","email"]
})
);
```

Passport now creates a special Google URL.

Example:

```

https://accounts.google.com/o/oauth2/v2/auth?...many parameters...

```

Then,

instead of returning HTML,

Passport responds with

```

302 Redirect

```

---

# What is 302 Redirect?

A **302 Redirect** tells the browser:

> "Don't stay here."

Instead,

visit another URL.

```

Browser

↓

GET /auth/google

↓

Server

↓

302 Redirect

↓

accounts.google.com

```

This is why you suddenly see Google's login page.

---

# Step 2 - Google Login

Now your browser reaches Google.

```

accounts.google.com

```

Google asks:

- Email
- Password

Google verifies your identity.

If successful,

Google asks:

```

Moodify wants access to:

✓ Your Profile

✓ Your Email

Allow?

```

---

# Why Does Google Ask Permission?

Suppose an application wants:

- Gmail
- Drive
- Calendar
- Photos

Should Google automatically allow it?

No.

Only you can decide.

This permission is called:

> **Consent**

---

# Step 3 - User Gives Consent

You click

```

Allow

```

Google now knows:

- User authenticated
- User approved access

But Google still does NOT send your password.

Instead,

Google creates something called

```

Authorization Code

```

---

# What is Authorization Code?

Authorization Code is

> A temporary one-time code that proves the user successfully authenticated.

Example:

```

4/0AX4XfWh....

```

Characteristics:

- Temporary
- Short-lived
- One-time use
- Cannot access resources directly

Think of it like a movie ticket.

The ticket itself doesn't show the movie.

It simply proves you purchased access.

---

# Step 4 - Redirect Back

Google redirects the browser back to

```

http://localhost:3000/auth/google/callback

```

with

```

GET /auth/google/callback?code=XYZ123

```

Notice carefully.

Google sends

```

Authorization Code

```

NOT

```

Password

```

---

# Why Doesn't Google Send the Password?

Imagine if Google sent your password.

Every website would know:

- Gmail password
- YouTube password
- Google Drive password

This would be a huge security risk.

Instead,

Google only sends a temporary code.

---

# Step 5 - Backend Receives Code

Your callback route executes.

```javascript
app.get(
"/auth/google/callback",
passport.authenticate("google"),
(req,res)=>{

}
)
```

Passport extracts

```

Authorization Code

```

from the URL.

---

# Step 6 - Exchange Authorization Code

Passport now contacts Google.

Your backend sends:

```

Authorization Code

Client ID

Client Secret

Redirect URI

```

Google checks

everything.

If valid,

Google returns

tokens.

---

# Why Doesn't Browser Exchange the Code?

Security.

Your backend knows

```

Client Secret

```

Your frontend does NOT.

Never expose

Client Secret

to the browser.

---

# OAuth Components

Let's understand every component.

---

# Client ID

Every Google application receives

```

Client ID

```

Example

```

123456789.apps.googleusercontent.com

```

Think of it as

your application's username.

Google uses it to identify

which application

is requesting authentication.

---

# Client Secret

Google also provides

```

Client Secret

```

Think of it as

your application's password.

Unlike Client ID,

Client Secret must NEVER be shared publicly.

It always stays on the backend.

---

# Redirect URI

Google must know

where to send users

after successful login.

Example

```

http://localhost:3000/auth/google/callback

```

This is called

Redirect URI.

Google only redirects to registered URIs.

This prevents attackers

from stealing Authorization Codes.

---

# Why Redirect URI Matters

Imagine anyone could receive

Authorization Codes.

Hackers could steal

user accounts.

Therefore,

Google checks

that the Redirect URI

exactly matches

the one registered

inside Google Cloud Console.

---

# Summary

So far, we have learned:

✅ User clicks Google Login

✅ Browser redirects to Google

✅ Google authenticates the user

✅ User grants permission

✅ Google generates an Authorization Code

✅ Browser returns to your backend

✅ Backend exchanges the code securely

We still haven't discussed the most important part:

> **What tokens does Google return, and why are there three different tokens?**

We'll cover that in **Part 3**, where we'll learn:

- Access Token
- Refresh Token
- ID Token
- Why Passport receives the profile
- How Google verifies your identity
- Why we generate our own JWT after Google Login

# 🔐 Chapter 2 - OAuth 2.0 Explained
# Part 3 - OAuth Tokens (Access Token, Refresh Token & ID Token)

> **"Google has successfully authenticated the user. Now what?"**

After Google verifies the user's identity, it doesn't simply say "Login Successful."

Instead, it sends **tokens**.

These tokens are used to securely communicate between your application and Google's servers.

---

# 📖 Table of Contents

- Why Tokens are Needed
- What is a Token?
- Access Token
- Refresh Token
- ID Token
- OAuth Flow After Authentication
- How Passport Gets the User Profile
- OAuth vs JWT
- Why Do We Still Generate Our Own JWT?
- Summary

---

# 🎯 Learning Objectives

By the end of this chapter, you will understand:

- Why OAuth uses tokens.
- Difference between Access Token, Refresh Token and ID Token.
- How Passport receives the user's profile.
- Why Google doesn't send the password.
- Why applications generate their own JWT after Google Login.

---

# Why Tokens?

Imagine entering a movie theatre.

You purchase a ticket.

After entering,

the staff doesn't ask for your payment receipt every minute.

Instead,

they give you a wristband.

The wristband proves

you already paid.

OAuth tokens work exactly like that.

Instead of asking the user to log in repeatedly,

Google issues tokens.

---

# What is a Token?

A token is simply a piece of data that proves something.

It usually proves

- Identity
- Permission
- Authentication

Think of it as a temporary digital identity card.

---

# Three Important OAuth Tokens

Google may issue three different tokens.

```
Google

↓

Access Token

↓

Refresh Token

↓

ID Token
```

Each token has a different purpose.

---

# 1. Access Token

The Access Token is used to access Google's protected resources.

Example:

Suppose your application wants to read:

- User Profile
- Gmail
- Calendar
- Drive

Your backend sends

```
Access Token
```

to Google.

Google checks it.

If valid,

Google returns the requested data.

---

## Real Example

Your application asks:

```
GET https://www.googleapis.com/oauth2/v2/userinfo
```

Along with

```
Authorization:

Bearer ACCESS_TOKEN
```

Google checks the token.

If valid,

Google returns

```json
{
    "id":"12345",
    "name":"Basak",
    "email":"basak@gmail.com",
    "picture":"..."
}
```

Notice

Google never asked for the password again.

The Access Token was enough.

---

# Properties of Access Token

- Short-lived
- Expires quickly
- Used to access APIs
- Sent with API requests
- Issued by Google

Example lifetime

```
1 Hour
```

---

# Why Does Access Token Expire?

Suppose someone steals your Access Token.

If it never expired,

the attacker could access your account forever.

Therefore,

Google keeps it short-lived.

---

# 2. Refresh Token

Now imagine

your Access Token expires.

Should the user log in again every hour?

That would be terrible.

Instead,

Google issues another token.

```
Refresh Token
```

---

# Purpose of Refresh Token

Refresh Token is used

to obtain a new Access Token

without asking the user to log in again.

---

# Flow

```
Access Token Expired

↓

Application Sends Refresh Token

↓

Google Verifies Refresh Token

↓

Google Creates New Access Token

↓

Application Continues Working
```

---

# Properties of Refresh Token

- Long-lived
- Never sent to APIs
- Used only to request a new Access Token
- Stored securely on the backend

---

# Why Not Use Refresh Token Everywhere?

Refresh Token is extremely powerful.

If stolen,

an attacker could continuously generate new Access Tokens.

Therefore,

it should never be exposed to the frontend.

---

# 3. ID Token

This is the token most beginners misunderstand.

ID Token is NOT used to access Google APIs.

Instead,

it contains information about the authenticated user.

Think of it as Google's Identity Card.

---

# What Does ID Token Contain?

Usually,

it contains

- User ID
- Email
- Name
- Profile Picture
- Email Verified
- Issuer
- Expiration Time

Example

```json
{
  "sub":"123456789",
  "email":"basak@gmail.com",
  "name":"Basak",
  "picture":"https://...",
  "email_verified":true
}
```

---

# Why Does Passport Need the ID Token?

Passport uses it

to identify

who logged in.

Passport extracts

the user's profile

from Google's response.

That's why

inside your callback

you receive

```javascript
(accessToken, refreshToken, profile, done)
```

---

# Let's Connect This to Your Code

Your callback looks like

```javascript
passport.use(
new GoogleStrategy(
{
clientID:process.env.GOOGLE_CLIENT_ID,
clientSecret:process.env.GOOGLE_CLIENT_SECRET,
callbackURL:"/auth/google/callback"
},
(accessToken,refreshToken,profile,done)=>{

return done(null,profile);

}
)
);
```

---

# Where Did `profile` Come From?

Many beginners think

Google directly sends

```
profile
```

Actually,

Passport receives

Google's response,

verifies it,

extracts

the user information,

and creates

```
profile
```

for you.

That's why

you can directly access

```javascript
profile.displayName

profile.id

profile.emails

profile.photos
```

without manually calling Google's APIs.

Passport has already done that work.

---

# OAuth Flow with Tokens

```
User

↓

Click Login

↓

Google Login

↓

Google Authentication

↓

Authorization Code

↓

Backend Exchanges Code

↓

Google Returns

Access Token
Refresh Token
ID Token

↓

Passport Creates Profile

↓

Your Callback Executes

↓

req.user = profile
```

---

# OAuth vs JWT

Many beginners think

OAuth and JWT

are the same.

They are not.

| OAuth | JWT |
|--------|-----|
| Authorization Framework | Token Format |
| Used to obtain permission | Used to represent information securely |
| Google issues OAuth tokens | Your backend usually issues JWT |
| Used during login | Used after login |

---

# Biggest Interview Question

## If Google already authenticated the user,

## Why do we create our own JWT?

Excellent question.

Imagine your application

has

- Admin
- Premium User
- Free User

Does Google know

which user

is an Admin?

No.

Google only knows

who the user is.

Your application knows

what the user can do.

Therefore,

after Google verifies the identity,

your backend

creates its own JWT.

That JWT contains

your application's data.

Example

```json
{
"id":"abc123",
"role":"Admin",
"isPremium":true
}
```

Google doesn't know

your database.

Only your backend does.

---

# Final Flow

```
Google

↓

Authenticates User

↓

Returns Tokens

↓

Backend Finds User

↓

Create User if Needed

↓

Generate JWT

↓

Store JWT

↓

User Logged In
```

Notice

Google's job

ends

after identity verification.

Your application's job

starts

after that.

---

# Key Takeaways

- Access Token accesses Google APIs.
- Refresh Token generates new Access Tokens.
- ID Token contains user identity.
- Passport extracts the user's profile using Google's response.
- OAuth does not replace JWT.
- Your backend still creates its own JWT.
- Google handles Authentication.
- Your backend handles Authorization.

---

# 📝 Summary

In this chapter, you learned:

- Why OAuth uses tokens.
- Difference between Access Token, Refresh Token and ID Token.
- How Passport receives the `profile` object.
- Why OAuth and JWT are different.
- Why your backend generates its own JWT even after Google Authentication.

These concepts bridge the gap between OAuth theory and Passport.js implementation.

---

# 🎤 Interview Questions

## 1. What is an Access Token?

A short-lived token used to access protected Google APIs on behalf of the user.

---

## 2. What is a Refresh Token?

A long-lived token used to obtain a new Access Token without asking the user to log in again.

---

## 3. What is an ID Token?

A token containing information about the authenticated user, such as their ID, email, and name.

---

## 4. Does Passport receive the user's password?

No. Passport never receives the user's password. Google authenticates the user and returns tokens and user information.

---

## 5. Why do we create our own JWT?

Because Google only verifies the user's identity. Your application needs its own JWT to store application-specific information such as user ID, roles, and permissions.

---

# 🚀 What's Next?

In **Part 4**, we'll cover:

- OpenID Connect (OIDC)
- OAuth vs OpenID Connect
- Why Google Sign-In uses OIDC
- OAuth Scopes
- Consent Screen
- Common OAuth Flows
- Security Best Practices
- Complete End-to-End Google Authentication Diagram
- Common Mistakes
- Interview Questions
- Final Revision