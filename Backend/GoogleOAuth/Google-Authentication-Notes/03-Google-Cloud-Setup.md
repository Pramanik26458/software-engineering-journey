# 🔐 Chapter 3 - Google Cloud Console Setup
# Part 4 - Common Errors, Best Practices & Interview Questions

> **"Most Google OAuth issues are not caused by Passport.js—they're caused by incorrect Google Cloud configuration."**

This chapter covers the most common mistakes developers make while setting up Google Authentication and how to fix them.

---

# 📖 Table of Contents

- Common OAuth Errors
- Error 1 - redirect_uri_mismatch
- Error 2 - invalid_client
- Error 3 - Access Blocked
- Error 4 - 400 Bad Request
- Error 5 - Callback Not Working
- Security Best Practices
- Production Deployment
- Interview Questions
- Chapter Summary

---

# 🎯 Learning Objectives

After completing this chapter, you will be able to:

- Debug Google OAuth errors quickly.
- Configure Google Cloud correctly.
- Secure your application.
- Prepare OAuth for production deployment.
- Answer common interview questions.

---

# Common OAuth Errors

Google OAuth is very strict.

Even a small mistake like

- Wrong Port
- Wrong Redirect URI
- Missing Client Secret

can stop authentication completely.

Let's understand the most common errors.

---

# Error 1 - redirect_uri_mismatch

This is the most common error.

Example

```
Error 400

redirect_uri_mismatch
```

---

## Why does it happen?

Google redirects the user only to registered Redirect URIs.

Suppose your code has

```javascript
callbackURL:"http://localhost:3000/auth/google/callback"
```

But Google Cloud Console contains

```
http://localhost:5000/auth/google/callback
```

The URLs don't match.

Google rejects the request.

---

## How to Fix

Open

```
Google Cloud Console

↓

APIs & Services

↓

Credentials

↓

OAuth Client

↓

Authorized Redirect URIs
```

Ensure it exactly matches

```
http://localhost:3000/auth/google/callback
```

Even changing

```
localhost

↓

127.0.0.1
```

will cause an error.

Google compares the complete URL.

---

# Error 2 - invalid_client

Example

```
Error

invalid_client
```

---

## Why?

Usually because

```
Client ID

or

Client Secret

is incorrect.
```

Possible reasons

- Wrong Client ID
- Wrong Client Secret
- Deleted OAuth Client
- Typo inside .env

---

## How to Fix

Check

```
GOOGLE_CLIENT_ID

GOOGLE_CLIENT_SECRET
```

Print them temporarily

```javascript
console.log(process.env.GOOGLE_CLIENT_ID);
console.log(process.env.GOOGLE_CLIENT_SECRET);
```

If you see

```
undefined
```

your `.env` file isn't loading correctly.

---

# Error 3 - Access Blocked

Example

```
Access blocked

This app hasn't completed Google's verification process.
```

---

## Why?

Your application is in

```
Testing Mode
```

and the logged-in user is

not added

as a Test User.

---

## Fix

Open

```
OAuth Consent Screen

↓

Audience

↓

Test Users

↓

Add your Gmail
```

Now only added users can log in.

---

# Error 4 - 400 Bad Request

Sometimes Google simply shows

```
400 Bad Request

The server cannot process the request.
```

Possible reasons

- Wrong Redirect URI
- Missing Client ID
- Wrong Callback URL
- Missing Scope
- Invalid OAuth Configuration

---

## Debugging Checklist

✔ Client ID correct

✔ Client Secret correct

✔ Redirect URI correct

✔ Port correct

✔ OAuth Client exists

✔ Consent Screen configured

✔ Test User added

---

# Error 5 - Callback Route Not Working

Suppose Google redirects

```
/auth/google/callback
```

but Express returns

```
404 Not Found
```

Usually because

```javascript
app.get(
"/auth/google/callback",
...
)
```

is missing

or

the route path is incorrect.

---

# Error 6 - Passport Strategy Not Working

Example

```
Unknown authentication strategy "google"
```

---

## Why?

Forgot

```javascript
passport.use(
new GoogleStrategy(...)
)
```

Passport doesn't know what

"google"

means.

---

# Error 7 - Environment Variables Undefined

Example

```
undefined
```

instead of

```
GOOGLE_CLIENT_ID
```

---

## Possible Reasons

- Forgot

```javascript
config();
```

- Wrong .env filename

- .env not in root folder

- Spelling mistake

Correct

```
GOOGLE_CLIENT_ID
```

Wrong

```
GOOGLECLIENTID
```

---

# Error 8 - Google Authentication Opens but Immediately Returns Home Page

Usually caused by

```javascript
passport.authenticate(
'google',
{
failureRedirect:'/'
}
)
```

Authentication failed,

so Passport redirected back.

Enable logging to find the actual issue.

---

# Security Best Practices

---

## Never Hardcode Secrets

❌ Wrong

```javascript
clientSecret:"ABC123"
```

✔ Correct

```javascript
clientSecret:process.env.GOOGLE_CLIENT_SECRET
```

---

## Never Upload .env to GitHub

Always include

```
.env
```

inside

```
.gitignore
```

Example

```
node_modules

.env
```

---

## Use HTTPS in Production

Development

```
http://localhost:3000
```

Production

```
https://yourdomain.com
```

OAuth should always run over HTTPS in production.

---

## Keep Client Secret Secret

Client Secret belongs only to your backend.

Never expose it

inside React

or

JavaScript running in the browser.

---

## Request Minimum Scopes

Instead of

```javascript
scope:[
"profile",
"email",
"drive",
"calendar"
]
```

Request only

```javascript
scope:[
"profile",
"email"
]
```

Less permissions

↓

More trust

↓

Better user experience

---

# Production Checklist

Before deployment

✅ HTTPS enabled

✅ Correct Redirect URI

✅ Correct Domain

✅ Environment Variables

✅ .gitignore includes .env

✅ OAuth Consent Screen Published

✅ JWT Secret Generated

✅ Error Logging Enabled

---

# Complete OAuth Setup Checklist

```
Create Google Cloud Project

↓

Enable OAuth Consent Screen

↓

Configure App Information

↓

Create OAuth Client

↓

Copy Client ID

↓

Copy Client Secret

↓

Configure Redirect URI

↓

Configure JavaScript Origins

↓

Add Test User

↓

Create .env

↓

Configure Passport

↓

Start Server

↓

Login with Google
```

---

# Best Practices

✔ Store secrets in `.env`

✔ Never expose Client Secret

✔ Use HTTPS

✔ Validate JWT

✔ Keep Access Tokens short-lived

✔ Handle authentication errors gracefully

✔ Request only required scopes

✔ Log errors during development

✔ Remove debug logs before production

---

# Interview Questions

## 1. What causes `redirect_uri_mismatch`?

It occurs when the Redirect URI in your application does not exactly match the Redirect URI registered in Google Cloud Console.

---

## 2. Why should the Client Secret never be exposed?

The Client Secret identifies your application to Google's servers. If exposed, an attacker could impersonate your application.

---

## 3. Why should `.env` be added to `.gitignore`?

Because it contains sensitive credentials such as Client Secret and JWT Secret that should never be committed to version control.

---

## 4. Why is HTTPS required in production?

HTTPS encrypts communication between the browser and the server, protecting tokens and sensitive data from interception.

---

## 5. Why should we request minimum scopes?

Requesting only the permissions required follows the Principle of Least Privilege, improving both security and user trust.

---

## 6. What is the purpose of Test Users?

When the OAuth Consent Screen is in Testing mode, only users added as Test Users can authenticate with the application.

---

# 📝 Chapter Summary

Congratulations!

You have completed the Google Cloud Console setup.

You now understand:

- How to configure Google Cloud.
- How OAuth Clients work.
- How Redirect URIs work.
- How to use Client ID and Client Secret.
- Common OAuth errors.
- Security best practices.
- Production deployment checklist.

Your Google Cloud configuration is now ready.

The next step is to integrate it with Passport.js and build the complete authentication system.

---

# 🚀 What's Next?

In **Chapter 4 – Project Setup**, we'll start writing code.

We'll cover:

- Creating the Node.js project
- Installing dependencies
- Folder structure
- Setting up Express
- Configuring Passport.js
- Writing the first Google Authentication route
- Understanding every line of code

From this point onward, we'll move from theory to implementation.

