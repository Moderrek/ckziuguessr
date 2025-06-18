const express = require('express');
const { json } = require('express');

const path = require('path');
const fs = require('fs');

const https = require('https');

function createApp(websiteRootDir) {
  const app = express();

  // Parsing json
  app.use(json());

  const htmlFile = path.join(websiteRootDir, 'index.html');

  // Serve website dir
  app.use(express.static(websiteRootDir));

  // Serve html file for every other request
  app.get('/*splat', (req, res) => {
    res.sendFile(htmlFile);
  });

  return app;
}

function readSSLKeys(key_filepath, cert_filepath) {
  const key_content = fs.readFileSync(key_filepath);
  const cert_content = fs.readFileSync(cert_filepath);
  
  return {
    key: key_content,
    cert: cert_content
  };
}

function doesSSLKeysExists(key_filepath, cert_filepath) {
  return fs.existsSync(key_filepath) && fs.existsSync(cert_filepath);
}

function serveHTTP(app, port, IP) {
  app.listen(port, IP, (error) => {
    if (error) {
      console.error(`ERROR: starting server:`, error);
      return;
    }
    console.log(`INFO: Listening on http://${IP}:${port}/`);
  });
}

function serveHTTPS(app, port, IP, sslKeys) {
  https.createServer(sslKeys, app).listen(port, IP, (error) => {
    if (error) {
      console.error(`ERROR: starting secure server:`, error);
      return;
    }
    console.log(`INFO: Listening on https://${IP}:${port}/`);
  });
}

function main() {
dir = path.join(__dirname, 'public');
console.log(`App Dir: `, dir);
app = createApp(dir);
serveHTTP(app, 80, '127.0.0.1');
if (doesSSLKeysExists("prv.key", "pub.csr")) {
  sslKeys = readSSLKeys("prv.key", "pub.csr");
  serveHTTPS(app, 80, '127.0.0.1', sslKeys);
}
}

try {
  main();
} catch(err) {
  console.error(err);
}
