# Glubean Example Tests

Example test repository for [Glubean](https://glubean.dev).

## Tests

This repository contains API tests for [JSONPlaceholder](https://jsonplaceholder.typicode.com):

- **Posts API**: List, get, create posts
- **Users API**: List, get users  
- **Todos API**: List todos

## Run Locally

```bash
# Install Glubean CLI
deno install -A jsr:@glubean/cli

# Run all tests
glubean run api.test.ts

# Run with filter
glubean run api.test.ts --filter="posts"

# Run smoke tests only
glubean run api.test.ts --tags="smoke"
```

## Environment Variables

Copy `.env.example` to `.env` for local development:

```
BASE_URL=https://jsonplaceholder.typicode.com
```
