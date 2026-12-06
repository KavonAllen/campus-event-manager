# Campus Event Manager API Documentation

## 1. Overview

The Campus Event Manager API provides endpoints for user authentication and event management. It uses Node.js and Express for the backend and MongoDB for data storage.

Interactive API documentation is available through Swagger.

- Local API URL: http://localhost:3000
- Swagger documentation: http://localhost:3000/api-docs

## 2. Authentication

The API uses JSON Web Tokens (JWT) to protect event management operations.

After a successful login, the API returns a token. Protected requests must include the token in the Authorization header:

Bearer YOUR_TOKEN

Requests without a token receive HTTP 401. Requests with an invalid or expired token receive HTTP 403.

## 3. Authentication Endpoints

### POST /api/auth/register

Creates a new user account.

Required JSON fields:
- username
- email
- password (at least 8 characters)

Successful response: HTTP 201.

Possible errors:
- HTTP 400: Missing or invalid information.
- HTTP 409: Email or username already exists.

### POST /api/auth/login

Authenticates an existing user.

Required JSON fields:
- email
- password

Successful response: HTTP 200 with a JWT and user information.

Possible errors:
- HTTP 400: Missing or invalid information.
- HTTP 401: Incorrect email or password.
- HTTP 500: Server configuration error.

## 4. Event Endpoints

### GET /api/events

Retrieves all events.

Authentication: Not required.

Successful response: HTTP 200 with the event list.

### GET /api/events/{id}

Retrieves one event using its MongoDB ID.

Authentication: Not required.

Possible errors:
- HTTP 400: Invalid event ID.
- HTTP 404: Event not found.

### POST /api/events

Creates a new event.

Authentication: Required.

Required JSON fields:
- title
- description
- location
- date
- organizer

Successful response: HTTP 201.

Possible errors:
- HTTP 400: Missing or invalid event information.
- HTTP 401: Authentication token missing.
- HTTP 403: Invalid or expired token.

### PUT /api/events/{id}

Updates an existing event.

Authentication: Required.

Requires a valid event ID and the event fields in the request body.

Possible errors:
- HTTP 400: Invalid ID or event information.
- HTTP 401: Authentication token missing.
- HTTP 403: Invalid or expired token.
- HTTP 404: Event not found.

### DELETE /api/events/{id}

Deletes an existing event.

Authentication: Required.

Possible errors:
- HTTP 400: Invalid event ID.
- HTTP 401: Authentication token missing.
- HTTP 403: Invalid or expired token.
- HTTP 404: Event not found.

## 5. HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request completed successfully |
| 201 | Resource created successfully |
| 400 | Invalid request or input |
| 401 | Authentication required |
| 403 | Invalid or expired authentication token |
| 404 | Resource or route not found |
| 409 | Duplicate account information |
| 500 | Internal server error |

## 6. API Testing and Documentation

The API was tested using Jest and Supertest. Automated tests cover user registration, login validation, event retrieval, invalid event IDs, authentication failures, invalid input types, and unknown routes.

Swagger provides an interactive interface for reviewing the available endpoints, request information, and response documentation.