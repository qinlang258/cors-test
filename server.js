const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// Enable CORS for all routes
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Test endpoint to check CORS with detailed logging
app.post('/test-cors', async (req, res) => {
  const { url, headers: customHeaders, body } = req.body;
  
  const requestHeaders = {
    'Content-Type': 'application/json',
    ...customHeaders
  };
  
  const logData = {
    requestUrl: url,
    requestHeaders,
    requestBody: body,
    timestamp: new Date().toISOString()
  };
  
  try {
    const response = await axios.post(url, body, {
      headers: requestHeaders
    });
    
    const result = {
      ...logData,
      responseStatus: response.status,
      responseHeaders: response.headers,
      responseData: response.data,
      corsStatus: 'SUCCESS'
    };
    
    console.log('Request Success:', JSON.stringify(result, null, 2));
    res.json(result);
    
  } catch (error) {
    const result = {
      ...logData,
      responseStatus: error.response?.status || 'NETWORK_ERROR',
      responseHeaders: error.response?.headers || {},
      responseData: error.response?.data || null,
      errorMessage: error.message,
      corsStatus: error.code === 'ENOTFOUND' || error.message.includes('CORS') ? 'CORS_ERROR' : 'API_ERROR'
    };
    
    console.log('Request Error:', JSON.stringify(result, null, 2));
    res.json(result);
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`CORS test server running at http://0.0.0.0:${PORT}`);
});
