# Plan: Backend API + MongoDB for Survey Submissions

## Goal
Create a Node.js/Express backend that receives the completed survey data and stores it in a MongoDB `requests` collection.

## Assumptions
- MongoDB is available (local or Atlas)
- Front-end POSTs `app.state.data` as JSON when the user hits "See my results"
- Backend will also serve the static front-end files

## Plan

### Step 1: Initialize Node.js project
- **Files**: `package.json`
- **Change**: Run `npm init -y`, install `express`, `mongoose`, `cors`, `dotenv`
- **Verify**: `cat package.json` shows dependencies listed

### Step 2: Create the MongoDB model
- **Files**: `server/models/Request.js`
- **Change**: Define Mongoose schema with fields: `firstName`, `lastName`, `email`, `phone`, `q1`–`q7`, `q5` (array), `home`, `dream`, `loved`, `submittedAt`
- **Verify**: File exists with correct schema

### Step 3: Create the Express server + API route
- **Files**: `server/index.js`, `.env`
- **Change**: Express app with CORS, JSON body parsing, static file serving for the front-end, and `POST /api/requests` route that validates required fields and saves to MongoDB
- **Verify**: `node server/index.js` starts without crash

### Step 4: Create route handler
- **Files**: `server/routes/requests.js`
- **Change**: POST handler validates `firstName`, `lastName`, `email` are present, then saves full payload to `requests` collection
- **Verify**: `curl -X POST http://localhost:3000/api/requests -H "Content-Type: application/json" -d "{}"` returns 400 error

### Step 5: Update front-end to submit data
- **Files**: `main.js`
- **Change**: Add `submitSurvey()` method that fires `fetch POST /api/requests` with `app.state.data` when navigating to s10. Show loading state on the button during submission.
- **Verify**: Complete quiz in browser, check MongoDB for new document in `requests`

## Risks & mitigations
- **MongoDB not installed**: Provide `.env.example` with Atlas connection string template
- **CORS issues**: Serve front-end from same Express server to avoid CORS entirely

## Rollback plan
- Delete `server/`, `package.json`, `node_modules/` to revert to static front-end
