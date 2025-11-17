# Tests

This directory contains all test suites for the project.

## Structure

```
tests/
├── unit/              # Unit tests for functions and utilities
├── integration/       # API integration tests
├── e2e/              # End-to-end tests (Playwright)
└── load/             # Performance and load tests
```

## Running Tests

### Unit Tests

Run unit tests with Vitest:

```bash
# From backend/
cd backend
npm test

# From frontend/
cd frontend
npm test
```

### Integration Tests

Integration tests verify API endpoints and database operations:

```bash
cd tests
npm test integration
```

### E2E Tests

End-to-end tests use Playwright to test the full application flow:

```bash
cd tests
npm run test:e2e
```

### Load Tests

Performance tests to ensure the application can handle expected traffic:

```bash
cd tests
npm run test:load
```

## Test Coverage

To generate coverage reports:

```bash
npm run test:coverage
```

Minimum coverage requirement: 70%

## Writing Tests

### Unit Tests

Unit tests should:
- Test individual functions and utilities
- Be fast and isolated
- Not depend on external services
- Use mocks for external dependencies

Example:
```typescript
import { describe, it, expect } from 'vitest';

describe('myFunction', () => {
  it('should return expected result', () => {
    expect(myFunction(input)).toBe(expectedOutput);
  });
});
```

### Integration Tests

Integration tests should:
- Test API endpoints
- Verify database operations
- Test service interactions
- Use test databases/environments

### E2E Tests

E2E tests should:
- Test complete user workflows
- Verify UI interactions
- Test critical paths
- Run against staging/dev environments

## CI/CD Integration

Tests are automatically run in GitHub Actions:
- Unit tests: On every push and PR
- Integration tests: On every push and PR
- E2E tests: Before production deployment
