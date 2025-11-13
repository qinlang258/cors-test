# CORS Test Project

Test CORS issues with the API endpoint: `https://atm.dev.stx365.com/chief-atm-core/api/v1/core/application/uploadVoucher/`

## Setup

```bash
cd /root/cors-test
npm install
npm start
```

## Usage

1. Open http://localhost:3000 in your browser
2. Click "Test Direct CORS Request" to test browser CORS policy
3. Click "Test Through Proxy" to test server-side request

## What it tests

- **Direct CORS**: Tests if the API allows cross-origin requests from browsers
- **Proxy Request**: Tests if the API is accessible from server-side (Node.js)

If direct CORS fails but proxy succeeds, the API doesn't have proper CORS headers configured.
