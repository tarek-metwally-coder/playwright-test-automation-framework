# E-commerce Test Automation Framework

## Overview
A Playwright-based test automation framework demonstrating API and UI testing for an e-commerce workflow.

## Tech Stack
- Playwright
- Node.js
- JavaScript/TypeScript
- Mock REST API (Express)

## Features
- API testing (CRUD operations)
- UI end-to-end smoke test
- Test isolation and reusable helpers
- Deterministic test data
- Session handling via storageState

## Test Coverage
### API Tests
- Create order (happy path)
- Validation scenarios
- Negative cases
- Error handling

### UI Tests
- User login
- Product browsing
- Purchase flow (smoke test)

## How to Run
```bash
npm install
npx playwright test
```

## Purpose

Built to demonstrate real-world test automation architecture and Playwright usage.