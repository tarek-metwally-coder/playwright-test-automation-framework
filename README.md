# E-commerce Test Automation Framework

## Overview
A Playwright-based test automation framework demonstrating API testing for an e-commerce workflow.

## Tech Stack
- Playwright
- Node.js
- JavaScript/TypeScript
- Mock REST API (Express)

## Features
- API testing for users, products, and orders
- Mock REST API using Express (in-memory database)
- Request/response validation testing
- Negative and edge-case test coverage



## How to Run
```bash
npm install
npx playwright test
```

## Key Design Decisions
- Uses a mock Express backend instead of external APIs for deterministic testing
- Fully isolated in-memory data store (no database dependency)
- Tests are independent and can run in any order

## Project Structure
```
├── helpers/            # reusable test utilities (extendable)
├── tests/              # Playwright API tests
├── server/             # Express mock API
├── playwright.config   # Playwright config
└── package.json
```
## Purpose

This repository serves as both:
- A demonstration of API test automation using Playwright
- A reusable template for future Playwright-based test projects

UI/E2E testing was intentionally excluded to keep the scope focused on API validation.