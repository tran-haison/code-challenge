# Live Scoreboard API Service Specification

## Overview

This document specifies the requirements and design for a Live Scoreboard API Service that provides real-time updates for a website's top 10 user scores. The service handles score updates, top score live broadcasting, and user authentication.

## Requirements

### Core Features
1. **Live Scoreboard**: Display top 10 users' scores in real-time
2. **Score Updates**: Handle score increment requests after user actions
3. **Real-time Updates**: Broadcast score changes to all connected clients
4. **Authentication**: Prevent unauthorized score manipulation

### User Stories
- As a user, I want to see the current top 10 scores updated in real-time
- As a user, I want my score to increase when I complete an action
- As a system, I want to prevent malicious users from manipulating scores

## System Architecture

### Tech Stack
- **Backend**: TypeScript, NodeJS/Express
- **Database**: MongoDB
- **Real-time Communication**: WebSocket
- **Authentication**: JWT

### High-Level Architecture
![Architecture](architecture.png)

## Main Flow

1. User completes an action (client)
2. Client sends API call to increase user score
3. Server receives API payload and validates token
4. Server updates user score in database
5. Server emits "scoreboard_changed" event to all connected clients
6. All connected clients receive an event, get new top 10 scores and update the scoreboard

![Flow](flow.png)

## Data Models

### User
- `id`: string
- `email`: string
- `password`: string
- `name`: string
- `score`: integer (default 0)

## API Endpoints

### Authentication Endpoints

#### 1. Register new user
- API: `POST /api/users/register`
- Description: create a new user account with email, password, and name
- Request body:
```json
{
  "email": "string",
  "password": "string",
  "name": "string"
}
```

#### 2. Login user
- API: `POST /api/users/login`
- Description: login user to the system with email and password
- Request body:
```json
{
  "email": "string",
  "password": "string"
}
```

### Score Endpoints

#### 1. Get top 10 scores
- API: `GET /api/scores/top`
- Description: get top 10 scores from all users, sorted in descending order
- Response:
```json
{
  "data": [
    {
      "id": "string",
      "name": "string",
      "score": 100,
    },
    {
      "id": "string",
      "name": "string",
      "score": 90
    },
    {
      "id": "string",
      "name": "string",
      "score": 80
    },
  ]
}
```

#### 2. Update user's score
- API: `POST /api/scores/update`
- Description: increase user's score after completing an action (authentication required).
- Header:
```json
{
  "Authorization": "<token>"
}
```

- Request body:
```json
{
  "user_id": "string",
  "score": 10
}
```

### WebSocket Events

#### 1. Client -> Server
- `join_scoreboard`: Join live scoreboard updates
- `leave_scoreboard`: Leave live scoreboard updates

#### 2. Server -> Client
- `scoreboard_changed`: Broadcast when top 10 changes

## Additional Improvements

#### 1. Cache
- Cache the top 10 list in memory for faster reads
- (Optional) Cache the lowest score in top 10. Check new user score after updating and compare to lowest score. Only emits event to clients if new user score is larger than lowest score.

#### 2. Authentication
- All score update requests must include JWT
- Limit the number of time for a user to update score
