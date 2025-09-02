# GigsLocal API Documentation

This documentation provides details about the APIs used in the GigsLocal application, a neighborhood marketplace for tasks and skills.

## API Overview

GigsLocal integrates with the following APIs:

1. [Farcaster API](./farcaster.md) - For user authentication and profile data
2. [Supabase API](./supabase.md) - For database operations and data persistence
3. [Privy API](./privy.md) - For wallet integration (future implementation)
4. [OpenAI API](./openai.md) - For AI-powered matching (future implementation)

## Authentication

GigsLocal uses Farcaster for authentication. Users sign in with their Farcaster account, and the application retrieves their profile information from Farcaster.

## Data Models

The application uses the following data models:

- [User](../models/User.md) - Represents a user in the application
- [Gig](../models/Gig.md) - Represents a micro-gig in the application
- [Project](../models/Project.md) - Represents a skill-based project in the application
- [Message](../models/Message.md) - Represents a message in the application
- [Conversation](../models/Conversation.md) - Represents a conversation between users
- [Transaction](../models/Transaction.md) - Represents a payment transaction

## API Endpoints

### Farcaster API

- `/users/{userId}` - Get user information by ID
- `/auth/request` - Generate a sign-in request
- `/auth/verify` - Verify a sign-in request

### Supabase API

- `/rest/v1/users` - User operations
- `/rest/v1/gigs` - Gig operations
- `/rest/v1/projects` - Project operations
- `/rest/v1/messages` - Message operations
- `/rest/v1/conversations` - Conversation operations
- `/rest/v1/transactions` - Transaction operations

### Privy API

- `/wallets` - Wallet operations (future implementation)

### OpenAI API

- `/v1/chat/completions` - AI-powered matching (future implementation)

## Error Handling

All API responses include appropriate HTTP status codes and error messages. The application handles errors gracefully and provides user-friendly error messages.

## Rate Limiting

The application respects rate limits imposed by the APIs it integrates with. It implements appropriate retry mechanisms and error handling for rate-limited requests.

## Security

All API requests are made securely using HTTPS. Authentication tokens are stored securely and never exposed to the client.

## Future Enhancements

Future API enhancements may include:

- Real-time updates using Supabase's real-time capabilities
- Integration with payment processors for handling micro-transactions
- Enhanced AI-powered matching for gigs and projects
- Integration with additional wallet providers

For detailed information about each API, please refer to the individual API documentation pages linked above.

