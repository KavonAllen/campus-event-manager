# Campus Event Manager

## Project Overview

Campus Event Manager is a backend application designed to manage campus
events and user accounts. It allows users to register, log in, view
available events, and perform event management operations through a REST
API.

The application was developed using Node.js, Express, and MongoDB. It
also uses JSON Web Tokens for authentication and Swagger for API
documentation.

## Technologies Used

-   Node.js
-   Express.js
-   MongoDB Atlas
-   Mongoose
-   JSON Web Tokens (JWT)
-   bcryptjs
-   Jest
-   Supertest
-   Swagger / OpenAPI
-   Git and GitHub

## Installation

1.  Clone the repository:

    ``` bash
    git clone https://github.com/KavonAllen/campus-event-manager.git
    ```

2.  Navigate into the project directory:

    ``` bash
    cd campus-event-manager
    ```

3.  Install the required dependencies:

    ``` bash
    npm install
    ```

## Environment Configuration

The application requires environment variables to connect to MongoDB
Atlas and configure authentication.

Create a `.env` file in the root directory of the project.

Add the following variables:

``` env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret_key
PORT=3000
```

Replace the placeholder values with your own MongoDB connection string
and a secure JWT secret.

Do not upload the `.env` file to GitHub because it contains sensitive
configuration information.

## Starting the Backend Server

After installing dependencies and configuring the environment variables,
start the backend server with:

``` bash
npm start
```

The application will connect to MongoDB Atlas and start running at:

http://localhost:3000

## API Documentation

Swagger provides an interactive interface for viewing and testing API
endpoints.

After starting the server, open:

http://localhost:3000/api-docs

The documentation includes available endpoints, request information,
authentication requirements, and response details.

## API Routes

### Authentication Routes

  Method   Endpoint             Description
  -------- -------------------- -------------------------
  POST     /api/auth/register   Register a new user
  POST     /api/auth/login      Log in an existing user

### Event Routes

  Method   Endpoint          Description
  -------- ----------------- --------------------------
  GET      /api/events       Retrieve all events
  GET      /api/events/:id   Retrieve an event by ID
  POST     /api/events       Create a new event
  PUT      /api/events/:id   Update an existing event
  DELETE   /api/events/:id   Delete an event

Event creation, updating, and deletion require a valid JWT
authentication token.

Include the token in the Authorization header:

``` text
Authorization: Bearer YOUR_TOKEN
```

## Testing

The project uses Jest and Supertest to test the backend API.

Run the automated test suite with:

``` bash
npm test
```

The tests cover authentication, event retrieval, input validation, and
error handling.

The test files are:

-   `tests/auth.test.js`
-   `tests/event.test.js`

## Project Documentation

Additional documentation is available in:

-   `API_DOCUMENTATION.md` - Describes API endpoints and responses.
-   `TEST_PLAN.md` - Explains the testing approach, test cases, and
    results.

## Author

Kavon Allen

Newberry College
