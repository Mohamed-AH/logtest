const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 8080;

let count = 0;
setInterval(() => {
  count += 1;
  console.log(`Log #${count} at ${new Date().toISOString()}`);
}, 1000);

// Serve static files (like index.html) from current dir
app.use(express.static(__dirname));

app.listen(port, () => {
  console.log(`Test app running on port ${port}`);
});
