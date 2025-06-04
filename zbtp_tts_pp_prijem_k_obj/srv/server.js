 const cds = require("@sap/cds");
const cov2ap = require("@sap/cds-odata-v2-adapter-proxy");
cds.on("bootstrap", (app) => app.use(cov2ap()));
module.exports = cds.server; 

/* const http = require("http");
const server = http.createServer((req, res) => {
  //ex-1 Inspect the request details
  const { headers, url, method } = req;
  console.log(headers, url, method);
  res.end("Welcome");
});

server.listen(4004, () => console.log("Listening to port 4004")); */
 