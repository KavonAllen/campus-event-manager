
# Campus Event Manager - API Test Plan

## 1. Testing Overview

The purpose of this test plan is to verify that the Campus Event Manager API works correctly, handles invalid requests, and protects routes that require authentication.

Testing was performed using Jest and Supertest. The tests cover authentication, event retrieval, input validation, and error handling.

## 2. Testing Environment

- Application: Campus Event Manager
- Backend: Node.js and Express
- Database: MongoDB with Mongoose
- Testing Framework: Jest
- HTTP Testing Library: Supertest
- API Documentation: Swagger / OpenAPI

## 3. Test Cases and Results

| Test Case | Expected Result | Actual Result |
|---|---|---|
| Retrieve all events | HTTP 200 | Passed |
| Retrieve event with invalid ID | HTTP 400 | Passed |
| Retrieve event that does not exist | HTTP 404 | Passed |
| Register a new user | HTTP 201 | Passed |
| Register with missing information | HTTP 400 | Passed |
| Login with missing information | HTTP 400 | Passed |
| Login with incorrect password | HTTP 401 | Passed |
| Create event without authentication | HTTP 401 | Passed |
| Create event with invalid token | HTTP 403 | Passed |
| Create event with an invalid field type | HTTP 400 | Passed |
| Access an unknown API route | HTTP 404 | Passed |

## 4. Testing Results

The completed test suite contained 11 tests across 2 test suites.

- Test suites passed: 2
- Tests passed: 11
- Tests failed: 0
- Snapshots: 0

All tests completed successfully.

## 5. Issues Identified and Improvements

During testing, an issue was identified in the event validation middleware. The original validation logic used the trim() method without first confirming that submitted values were strings.

This could cause an error if a user submitted an incorrect data type. The middleware was updated to verify that required text fields are strings before validating their contents.

Authentication testing also confirmed that requests without a token receive an unauthorized response, while requests with invalid tokens are rejected.

## 6. Conclusion

The testing process helped verify that the Campus Event Manager API handles normal requests, invalid information, and authentication errors correctly. The improvements to input validation also made the application more reliable.

All 11 automated tests passed, providing evidence that the tested API functionality is working as expected.
