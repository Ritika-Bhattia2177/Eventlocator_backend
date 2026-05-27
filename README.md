# Event Locator API

A Node.js, Express, and MongoDB REST API for managing users and events.

## Features

- User registration and login
- JWT authentication
- CRUD operations for events
- MongoDB database with Mongoose models
- Middleware for security, logging, rate limiting, and error handling
- Search, filter, and pagination for event listings

## Project structure

- `src/config` - database connection
- `src/controllers` - request handlers
- `src/middleware` - auth and error middleware
- `src/models` - Mongoose models
- `src/routes` - API routes
- `src/utils` - reusable helpers

## MongoDB note

In MongoDB, the database is created automatically when the first document is inserted.
For this project:

- Database name: `eventlocator`
- Collections: `users`, `events`

So the API will create the database and collections on first successful register or event creation.

## Setup

1. Install dependencies:
   - `npm install`

2. Copy `.env.example` to `.env` and update the values.

3. Start the server:
   - Development: `npm run dev`
   - Production: `npm start`

## Environment variables

- `PORT` - server port
- `MONGO_URI` - MongoDB connection URI
- `MONGO_DB_NAME` - database name
- `JWT_SECRET` - secret used to sign tokens
- `JWT_EXPIRES_IN` - token expiry
- `CORS_ORIGIN` - allowed frontend origin

## API flow

1. Client sends a request to an endpoint.
2. Express receives the request and passes it through middleware.
3. Security/logging middleware runs first.
4. Authentication middleware verifies the JWT for protected routes.
5. Controller processes the request.
6. Controller talks to MongoDB through Mongoose models.
7. Response is returned in JSON format.
8. Errors are caught and sent by the global error handler.

## Authentication flow

1. User registers at `/api/auth/register`.
2. Password is hashed before saving in MongoDB.
3. User logs in at `/api/auth/login`.
4. Server verifies credentials and returns a JWT.
5. Client sends the token in the request header:
   - `Authorization: Bearer <token>`
6. Protected routes verify the token before allowing access.

## Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Events
- `GET /api/events`
- `GET /api/events/:id`
- `POST /api/events`
- `PATCH /api/events/:id`
- `DELETE /api/events/:id`

## Example request bodies

### Register
```json
{
  "name": "Ritika",
  "email": "ritika@example.com",
  "password": "password123"
}
```

### Login
```json
{
  "email": "ritika@example.com",
  "password": "password123"
}
```

### Create event
```json
{
  "title": "Tech Meetup 2026",
  "description": "A local meetup for developers and tech enthusiasts.",
  "category": "technology",
  "venue": "City Hall",
  "address": "123 Main Street",
  "city": "Mumbai",
  "state": "Maharashtra",
  "country": "India",
  "eventDate": "2026-06-15",
  "startTime": "18:00",
  "endTime": "21:00",
  "price": 0,
  "capacity": 100,
  "availableSpots": 100,
  "isOnline": false,
  "tags": ["meetup", "developer"],
  "imageUrl": "https://example.com/image.jpg"
}
```

## Postman testing

1. Import the routes manually or create a Postman collection.
2. Register a user.
3. Login and copy the JWT token.
4. Add the token to protected requests using the Authorization header.
5. Test CRUD endpoints for events.

### Suggested Postman headers
- `Content-Type: application/json`
- `Authorization: Bearer <token>` for protected routes

## Notes for MongoDB Atlas

If using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.
Example:

`mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/eventlocator?retryWrites=true&w=majority`

## What to explain in your submission

- How request enters the API
- How JWT is issued and verified
- How MongoDB stores users and events
- How middleware protects routes
- How errors are handled centrally
