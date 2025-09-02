const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

let count = 0;
setInterval(() => {
  count += 1;
  console.log(`Log #${count} at ${new Date().toISOString()}`);
}, 1000);

app.get('/', (req, res) => {
  res.send('<h1>Fly.io Log Test</h1><p>Check your logs for streaming output.</p>');
});

app.listen(port, () => {
  console.log(`Test app running on port ${port}`);
});
