Course API – Backend Assignment
Overview

This project is a Node.js + Express REST API built as part of the Backend Test for Global Dream Connect.

The API manages courses, lessons, and user progress tracking, using in-memory storage as allowed in the assignment.

Features Implemented

Create and manage courses with lessons and quiz questions

Track user progress per course and lesson

Store quiz scores per lesson

RESTful API design

Input validation and proper HTTP status codes

Error handling (400, 401, 404)

Basic authentication using API key middleware

Tech Stack

Node.js

Express.js

In-memory data store (JavaScript objects)

No database or external services are used, as per assignment scope.

Project Structure
backend-course-api/
│
├── server.js
├── data.js
├── middleware/
│   └── auth.js
└── README.md

Authentication

All API requests require an API key header:

x-api-key: test123


If the header is missing or invalid, the API returns:

401 Unauthorized

API Endpoints
1. Create Course

POST /courses

Request Body:

{
  "id": "c1",
  "title": "Frontend Basics",
  "lessons": [
    {
      "lessonId": "l1",
      "title": "HTML",
      "quiz": [
        {
          "question": "What is HTML?",
          "correctAnswer": "Markup Language"
        }
      ]
    }
  ]
}


Responses:

201 Created – Course created

400 Bad Request – Invalid input or duplicate course

2. Get Course Details

GET /courses/:id

Responses:

200 OK – Course details

404 Not Found – Course not found

3. Update User Progress

POST /courses/:id/progress

Request Body:

{
  "userId": "user1",
  "lessonId": "l1",
  "score": 1
}


Responses:

200 OK – Progress updated

400 Bad Request – Invalid input

404 Not Found – Course not found

4. Get User Progress Report

GET /courses/:id/progress/:userId

Responses:

200 OK – User progress report

404 Not Found – No progress found for user or course

Error Handling

400 – Invalid request data

401 – Unauthorized (missing/invalid API key)

404 – Resource not found

How to Run Locally
npm init -y
npm install express
node server.js


Server runs on:

http://localhost:3000

Notes

Data is stored in memory, so restarting the server resets all data.

This is intentional and acceptable for the assignment.

Conclusion

This backend implementation fulfills all requirements mentioned in the assignment, including REST API design, authentication simulation, validation, progress tracking, and error handling.