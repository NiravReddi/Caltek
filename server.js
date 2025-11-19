const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

// Handle all routes
app.get('*', (req, res) => {
  const requestedPath = path.join(__dirname, req.path);
  
  // Check if the requested file exists
  if (fs.existsSync(requestedPath) && fs.statSync(requestedPath).isFile()) {
    return res.sendFile(requestedPath);
  }
  
  // Check if it's a request for a file with extension (404 if not found)
  if (path.extname(req.path)) {
    return res.status(404).send('File not found');
  }
  
  // For routes without extension, serve index.html (SPA-style routing)
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

