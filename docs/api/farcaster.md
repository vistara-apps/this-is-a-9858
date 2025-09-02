# Farcaster API Documentation

GigsLocal integrates with Farcaster for user authentication and profile data retrieval. This document provides details about the Farcaster API endpoints used in the application.

## API Overview

Farcaster is a decentralized social network that provides APIs for authentication and user data retrieval. GigsLocal uses Farcaster to authenticate users and retrieve their profile information.

## Authentication

### Generate Sign-In Request

Generates a sign-in request for Farcaster authentication.

**Endpoint:** `/farcaster/auth/request`

**Method:** `POST`

**Request Body:**
```json
{
  "app_name": "GigsLocal",
  "app_description": "Your neighborhood marketplace for tasks and skills"
}
```

**Response:**
```json
{
  "request_id": "string",
  "message": "string",
  "qr_code_url": "string",
  "expires_at": "string"
}
```

### Verify Sign-In

Verifies a Farcaster sign-in request.

**Endpoint:** `/farcaster/auth/verify`

**Method:** `POST`

**Request Body:**
```json
{
  "token": "string"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "farcaster_id": "string",
    "username": "string",
    "display_name": "string",
    "profile_picture_url": "string"
  }
}
```

## User Data

### Get User by ID

Retrieves user information by Farcaster ID.

**Endpoint:** `/users/{userId}`

**Method:** `GET`

**Response:**
```json
{
  "farcaster_id": "string",
  "username": "string",
  "display_name": "string",
  "profile_picture_url": "string",
  "bio": "string",
  "followers_count": 0,
  "following_count": 0
}
```

### Search Users

Searches for users by username.

**Endpoint:** `/users/search`

**Method:** `GET`

**Query Parameters:**
- `q` - Search query
- `limit` - Maximum number of results to return

**Response:**
```json
{
  "users": [
    {
      "farcaster_id": "string",
      "username": "string",
      "display_name": "string",
      "profile_picture_url": "string"
    }
  ]
}
```

## Notifications

### Send Notification

Sends a notification to a user.

**Endpoint:** `/notifications`

**Method:** `POST`

**Request Body:**
```json
{
  "recipient_id": "string",
  "message": "string"
}
```

**Response:**
```json
{
  "success": true,
  "notification_id": "string"
}
```

## Error Handling

Farcaster API errors are handled gracefully by the application. Common error scenarios include:

- Invalid authentication token
- User not found
- Rate limiting
- Network errors

The application provides appropriate error messages to the user and implements retry mechanisms where appropriate.

## Implementation Details

GigsLocal uses the Neynar API client to interact with Farcaster. The client handles authentication, request formatting, and error handling.

```javascript
// Example of using the Farcaster API client
import farcasterService from '../services/farcasterService';

// Generate sign-in request
const signInRequest = await farcasterService.auth.generateSignInRequest();

// Verify sign-in
const verificationResult = await farcasterService.auth.verifySignIn(token);

// Get user by ID
const user = await farcasterService.user.getUserById(farcasterId);
```

## Security Considerations

- Authentication tokens are stored securely and never exposed to the client
- All API requests are made securely using HTTPS
- The application respects Farcaster's rate limits and terms of service

## Future Enhancements

Future enhancements to the Farcaster integration may include:

- Support for Farcaster's social graph features
- Integration with Farcaster's messaging capabilities
- Enhanced profile data synchronization

