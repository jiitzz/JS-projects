const http = require("http");
const fs = require("fs");
const path = require("path");

// In-memory appointment slots
const slots = [
  {
    id: 1,
    startTime: "2026-03-01T09:00",
    endTime: "2026-03-01T09:30",
    status: "available"
  },
  {
    id: 2,
    startTime: "2026-03-01T10:00",
    endTime: "2026-03-01T10:30",
    status: "available"
  }
];

const server = http.createServer((req, res) => {
  // ---- API Endpoint ----
  if (req.url === "/api/slots" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(slots));
    return;
  }

  // ---- Serve HTML Pages ----
  let filePath = "./public/index.html"; // default page
  if (req.url === "/provider") {
    filePath = "./public/provider.html";
  } else if (req.url === "/client") {
    filePath = "./public/client.html";
  }

  // Read and serve file
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end("Server error");
      return;
    }

    // Determine content type
    const ext = path.extname(filePath);
    let contentType = "text/html";
    if (ext === ".js") contentType = "text/javascript";
    if (ext === ".css") contentType = "text/css";

    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});