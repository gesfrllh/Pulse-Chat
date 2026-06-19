# Types Claude - PRD-Compliant TypeScript Definitions

This folder contains TypeScript type definitions that fully comply with the Product Requirement Document (PRD) for the Real-Time Chat & Spaces Platform backend.

## Overview

Instead of modifying the existing types in the `types/` folder, this `types_claude/` folder contains a complete, PRD-compliant set of types including:

1. **All Enums** - Matching the PRD specifications exactly
2. **All Database Models** - All 13 entities from the PRD schema with correct relationships
3. **All API Payload Types** - Request and response DTOs for every endpoint described in the PRD

## Files

- `enums.ts` - All enum types (ConnectionStatus, CircleType, MessageType, etc.)
- `models.ts` - All 13 database model interfaces (User, Profile, Connection, etc.)
- `api-types.ts` - All API request/response payload types (DTOs)
- `index.ts` - Barrel export for easy importing
- `README.md` - This file

## Usage

To use these types in your application:

```typescript
import { User, Profile } from '~/types_claude/models';
import { RegisterPayload, LoginResponse } from '~/types_claude/api-types';
import { ConnectionStatus, RoomType } from '~/types_claude/enums';
// or import everything
import * as types from '~/types_claude';
```

## PRD Compliance

These types implement **all** specifications from the PRD:

### ✅ Enums (Section 2)
- ConnectionStatus: PENDING, ACCEPTED, REJECTED, BLOCKED
- CircleType: CONNECTION, CIRCLE, INNER_CIRCLE
- MessageType: TEXT, MEDIA, VOICE, POLL, SYSTEM
- MessageStatus: SENT, DELIVERED, READ
- RoomType: PRIVATE, PUBLIC
- RoomRole: OWNER, ADMIN, MEMBER, MUTED
- PulseType: NORMAL, PRIORITY

### ✅ Database Models (Section 3)
All 13 models implemented with:
- Correct field types and nullability
- Proper relationships (FK references)
- Unique constraints as specified
- Default values where applicable

### ✅ API Payloads (Section 5)
All endpoint request/response bodies implemented:
- Auth Module: register, login, refresh, google
- Profiles Module: me, update, find by PIN
- Connections Module: list, requests, send, accept, reject, block
- Circles Module: members, update level
- Rooms Module: list, create, get details, create poll, vote
- Chat Module: get messages, send, edit, delete, read, react, pusher auth
- Pulses Module: create, get feed

### ✅ Unified Response Envelope (Section 4)
All API responses use the `ApiResponseDto<T>` wrapper as specified.

## Note on Existing Types

The existing types in the `types/` folder have been left unchanged as requested. These new types in `types_claude/` provide a complete, PRD-compliant alternative that can be used throughout the application backend.

## Next Steps

To implement the full backend per PRD, you would:
1. Use these types in your NestJS controllers and services
2. Implement Prisma models matching these interfaces
3. Build controllers for each API endpoint
4. Add authentication guards (JWT)
5. Integrate Pusher for real-time events
6. Add validation pipes using these DTOs