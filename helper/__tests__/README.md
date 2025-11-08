# User Store (userdb.ts) Test Suite

## Overview

Comprehensive Jest test suite for the user store module (`userdb.ts`) that validates state management, persistence, and edge cases.

## Prerequisites

Before running the tests, ensure you have the required dependencies:

```bash
npm install --save-dev @types/jest
```

If not already installed, the project already has:

- `jest` (v30.2.0)
- `@testing-library/react` (v16.3.0)
- `@testing-library/jest-dom` (v6.9.1)
- `jest-environment-jsdom` (v30.2.0)

## Running the Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage report
npm run test:coverage

# Run only userdb tests
npm test userdb
```

## Test Coverage

### 1. Store Initialization (3 tests)

- ✓ Initializes with null user
- ✓ Has setUser method available
- ✓ Loads persisted user from localStorage on initialization

### 2. setUser Functionality (4 tests)

- ✓ Updates user state when setUser is called
- ✓ Updates user with all optional fields
- ✓ Updates user without optional photoUrl
- ✓ Allows multiple consecutive user updates

### 3. Persistence Logic (3 tests)

- ✓ Persists user to localStorage when setUser is called
- ✓ Uses correct storage key "user-storage"
- ✓ Restores user from localStorage after store recreation

### 4. Edge Cases (10 tests)

- ✓ Handles setting null user
- ✓ Handles user with empty strings
- ✓ Handles user with special characters in fields
- ✓ Handles very long string values
- ✓ Handles rapid consecutive updates
- ✓ Handles localStorage quota exceeded gracefully
- ✓ Handles corrupted localStorage data
- ✓ Handles localStorage being undefined/unavailable
- ✓ Maintains referential equality for unchanged state
- ✓ Creates new reference for different user object

### 5. State Transitions (5 tests)

- ✓ Maintains referential equality for unchanged state
- ✓ Creates new reference for different user object
- ✓ Handles transition from null to user
- ✓ Handles transition from user to null
- ✓ Allows switching between different users

### 6. Exported Constants (4 tests)

- ✓ Exports userIds array with correct values
- ✓ Exports names array with correct values
- ✓ Has matching lengths for userIds and names
- ✓ Maintains immutability of exported constants

### 7. TypeScript Type Safety (2 tests)

- ✓ Accepts valid User object
- ✓ Enforces required User fields through TypeScript

### 8. Multiple Store Instances (2 tests)

- ✓ Shares state across multiple hook instances
- ✓ Updates all instances when state changes

## Total Tests: 33

## Test Structure

Each test suite follows this structure:

- **Arrange**: Set up test data and initial state
- **Act**: Perform the action being tested
- **Assert**: Verify the expected outcome

## Key Testing Patterns

### 1. localStorage Mocking

Tests use a comprehensive localStorage mock that tracks:

- `getItem` calls
- `setItem` calls
- `removeItem` calls
- `clear` calls

### 2. Store State Reset

Each test begins with a clean slate:

```typescript
beforeEach(() => {
  jest.clearAllMocks();
  localStorageMock.clear();
  // Reset store to initial state
});
```

### 3. Async Rehydration Testing

Tests properly wait for Zustand's rehydration:

```typescript
await waitFor(() => {
  expect(result.current.user).toEqual(expectedUser);
});
```

### 4. Error Scenario Testing

Tests verify graceful handling of:

- Storage quota exceeded errors
- Corrupted JSON data
- Missing localStorage API
- Network failures (implicit)

## What These Tests Validate

### Functional Requirements

- ✅ User state can be set and retrieved
- ✅ State persists across page reloads
- ✅ Multiple components can share the same user state
- ✅ User data includes all required fields (uid, displayName, email)
- ✅ Optional fields (photoUrl) are handled correctly

### Non-Functional Requirements

- ✅ Performance: Handles rapid consecutive updates
- ✅ Reliability: Gracefully handles storage failures
- ✅ Data Integrity: Validates data structure and types
- ✅ Security: Handles special characters and malformed input

### Edge Cases & Error Scenarios

- ✅ Null/undefined user states
- ✅ Empty string values
- ✅ Special characters and XSS-style inputs
- ✅ Very large data payloads
- ✅ Storage API unavailability
- ✅ Data corruption
- ✅ Quota errors

## Notes

- Tests do **not** modify the original `userdb.ts` implementation
- All tests are isolated and can run in any order
- Tests verify the existing behavior without assuming implementation details
- Mock setup ensures tests don't depend on actual browser localStorage

## Troubleshooting

### TypeScript Errors in Test File

If you see TypeScript errors about `jest`, `describe`, `it`, or `expect` not being defined:

```bash
npm install --save-dev @types/jest
```

### Tests Not Running

Ensure Jest configuration files are present:

- `jest.config.js` (root level)
- `jest.setup.js` (root level)

### localStorage Not Mocked Properly

The test file includes its own localStorage mock. If issues persist, check that `jest.setup.js` is being loaded correctly via Jest config.
