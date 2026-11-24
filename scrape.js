const https = require('https');
https.get('https://duna.com', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const matches = data.match(/https:\/\/framerusercontent\.com\/images\/[^"\s)]+/g) || [];
    console.log(Array.from(new Set(matches)));
  });
});
