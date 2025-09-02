# Supabase API Documentation

GigsLocal uses Supabase as its backend database service. This document provides details about the Supabase API endpoints and operations used in the application.

## API Overview

Supabase provides a PostgreSQL database with a RESTful API interface. GigsLocal uses Supabase for storing and retrieving user data, gig postings, project details, messages, and transactions.

## Authentication

GigsLocal uses Supabase's authentication system in conjunction with Farcaster authentication. When a user signs in with Farcaster, their profile information is stored in Supabase.

## Database Schema

The Supabase database includes the following tables:

### Users Table

Stores user information.

```sql
CREATE TABLE users (
  user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  farcaster_id TEXT UNIQUE NOT NULL,
  username TEXT NOT NULL,
  profile_picture_url TEXT,
  location TEXT,
  skills TEXT[],
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Gigs Table

Stores gig information.

```sql
CREATE TABLE gigs (
  gig_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  poster_id UUID REFERENCES users(user_id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location_proximity TEXT,
  payment_amount DECIMAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE,
  assigned_user_id UUID REFERENCES users(user_id),
  completed_at TIMESTAMP WITH TIME ZONE
);
```

### Gig Applicants Table

Stores gig applications.

```sql
CREATE TABLE gig_applicants (
  gig_id UUID REFERENCES gigs(gig_id) NOT NULL,
  user_id UUID REFERENCES users(user_id) NOT NULL,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (gig_id, user_id)
);
```

### Projects Table

Stores project information.

```sql
CREATE TABLE projects (
  project_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID REFERENCES users(user_id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'seeking_members',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);
```

### Project Skills Table

Stores project required skills.

```sql
CREATE TABLE project_skills (
  project_id UUID REFERENCES projects(project_id) NOT NULL,
  skill TEXT NOT NULL,
  PRIMARY KEY (project_id, skill)
);
```

### Project Members Table

Stores project memberships.

```sql
CREATE TABLE project_members (
  project_id UUID REFERENCES projects(project_id) NOT NULL,
  user_id UUID REFERENCES users(user_id) NOT NULL,
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (project_id, user_id)
);
```

### Conversations Table

Stores conversations between users.

```sql
CREATE TABLE conversations (
  conversation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  gig_id UUID REFERENCES gigs(gig_id),
  project_id UUID REFERENCES projects(project_id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Conversation Participants Table

Stores conversation participants.

```sql
CREATE TABLE conversation_participants (
  conversation_id UUID REFERENCES conversations(conversation_id) NOT NULL,
  user_id UUID REFERENCES users(user_id) NOT NULL,
  PRIMARY KEY (conversation_id, user_id)
);
```

### Messages Table

Stores messages in conversations.

```sql
CREATE TABLE messages (
  message_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(conversation_id) NOT NULL,
  sender_id UUID REFERENCES users(user_id) NOT NULL,
  content TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  read BOOLEAN DEFAULT FALSE
);
```

### Transactions Table

Stores payment transactions.

```sql
CREATE TABLE transactions (
  transaction_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  gig_id UUID REFERENCES gigs(gig_id),
  sender_id UUID REFERENCES users(user_id) NOT NULL,
  recipient_id UUID REFERENCES users(user_id) NOT NULL,
  amount DECIMAL NOT NULL,
  fee DECIMAL NOT NULL,
  total DECIMAL NOT NULL,
  payment_method TEXT NOT NULL,
  status TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## API Endpoints

GigsLocal uses Supabase's RESTful API for database operations. The base URL for all endpoints is `https://your-supabase-url.supabase.co/rest/v1/`.

### User Operations

#### Get User by ID

**Endpoint:** `/users?user_id=eq.{userId}`

**Method:** `GET`

**Response:**
```json
[
  {
    "user_id": "uuid",
    "farcaster_id": "string",
    "username": "string",
    "profile_picture_url": "string",
    "location": "string",
    "skills": ["string"],
    "bio": "string",
    "created_at": "timestamp",
    "updated_at": "timestamp"
  }
]
```

#### Create or Update User

**Endpoint:** `/users`

**Method:** `POST` (for create) or `PATCH` (for update)

**Request Body:**
```json
{
  "farcaster_id": "string",
  "username": "string",
  "profile_picture_url": "string",
  "location": "string",
  "skills": ["string"],
  "bio": "string"
}
```

**Response:**
```json
{
  "user_id": "uuid",
  "farcaster_id": "string",
  "username": "string",
  "profile_picture_url": "string",
  "location": "string",
  "skills": ["string"],
  "bio": "string",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

### Gig Operations

#### Get Gigs

**Endpoint:** `/gigs`

**Method:** `GET`

**Query Parameters:**
- `status` - Filter by status
- `location` - Filter by location
- `payment_amount` - Filter by payment amount

**Response:**
```json
[
  {
    "gig_id": "uuid",
    "poster_id": "uuid",
    "title": "string",
    "description": "string",
    "location_proximity": "string",
    "payment_amount": "number",
    "status": "string",
    "created_at": "timestamp",
    "updated_at": "timestamp",
    "expires_at": "timestamp",
    "assigned_user_id": "uuid",
    "completed_at": "timestamp"
  }
]
```

#### Create Gig

**Endpoint:** `/gigs`

**Method:** `POST`

**Request Body:**
```json
{
  "poster_id": "uuid",
  "title": "string",
  "description": "string",
  "location_proximity": "string",
  "payment_amount": "number",
  "status": "string",
  "expires_at": "timestamp"
}
```

**Response:**
```json
{
  "gig_id": "uuid",
  "poster_id": "uuid",
  "title": "string",
  "description": "string",
  "location_proximity": "string",
  "payment_amount": "number",
  "status": "string",
  "created_at": "timestamp",
  "updated_at": "timestamp",
  "expires_at": "timestamp"
}
```

### Project Operations

#### Get Projects

**Endpoint:** `/projects`

**Method:** `GET`

**Query Parameters:**
- `status` - Filter by status

**Response:**
```json
[
  {
    "project_id": "uuid",
    "creator_id": "uuid",
    "title": "string",
    "description": "string",
    "status": "string",
    "created_at": "timestamp",
    "updated_at": "timestamp",
    "completed_at": "timestamp"
  }
]
```

#### Create Project

**Endpoint:** `/projects`

**Method:** `POST`

**Request Body:**
```json
{
  "creator_id": "uuid",
  "title": "string",
  "description": "string",
  "status": "string"
}
```

**Response:**
```json
{
  "project_id": "uuid",
  "creator_id": "uuid",
  "title": "string",
  "description": "string",
  "status": "string",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

### Message Operations

#### Get Messages

**Endpoint:** `/messages?conversation_id=eq.{conversationId}`

**Method:** `GET`

**Response:**
```json
[
  {
    "message_id": "uuid",
    "conversation_id": "uuid",
    "sender_id": "uuid",
    "content": "string",
    "timestamp": "timestamp",
    "read": "boolean"
  }
]
```

#### Send Message

**Endpoint:** `/messages`

**Method:** `POST`

**Request Body:**
```json
{
  "conversation_id": "uuid",
  "sender_id": "uuid",
  "content": "string"
}
```

**Response:**
```json
{
  "message_id": "uuid",
  "conversation_id": "uuid",
  "sender_id": "uuid",
  "content": "string",
  "timestamp": "timestamp",
  "read": false
}
```

### Transaction Operations

#### Create Transaction

**Endpoint:** `/transactions`

**Method:** `POST`

**Request Body:**
```json
{
  "gig_id": "uuid",
  "sender_id": "uuid",
  "recipient_id": "uuid",
  "amount": "number",
  "fee": "number",
  "total": "number",
  "payment_method": "string",
  "status": "string"
}
```

**Response:**
```json
{
  "transaction_id": "uuid",
  "gig_id": "uuid",
  "sender_id": "uuid",
  "recipient_id": "uuid",
  "amount": "number",
  "fee": "number",
  "total": "number",
  "payment_method": "string",
  "status": "string",
  "timestamp": "timestamp"
}
```

## Real-time Subscriptions

GigsLocal uses Supabase's real-time capabilities to provide real-time updates for messages and notifications.

```javascript
// Example of subscribing to real-time updates
const subscription = supabase
  .channel('public:messages')
  .on('postgres_changes', { 
    event: 'INSERT', 
    schema: 'public', 
    table: 'messages' 
  }, (payload) => {
    // Handle new message
  })
  .subscribe();
```

## Error Handling

Supabase API errors are handled gracefully by the application. Common error scenarios include:

- Database constraints violations
- Authentication errors
- Network errors

The application provides appropriate error messages to the user and implements retry mechanisms where appropriate.

## Implementation Details

GigsLocal uses the Supabase JavaScript client to interact with the Supabase API. The client handles authentication, request formatting, and error handling.

```javascript
// Example of using the Supabase client
import { supabase } from '../services/supabaseService';

// Get user by ID
const { data, error } = await supabase
  .from('users')
  .select('*')
  .eq('user_id', userId)
  .single();
```

## Security Considerations

- API keys are stored securely and never exposed to the client
- Row-level security policies are implemented to restrict access to data
- All API requests are made securely using HTTPS

## Future Enhancements

Future enhancements to the Supabase integration may include:

- Enhanced real-time capabilities for notifications
- Full-text search for gigs and projects
- Geospatial queries for location-based filtering

