const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

// const io = new Server(server, {
//   cors: {
//     origin: "http://localhost:3000",
//     methods: ["GET", "POST"]
//   }
// });

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // ⬅️ React dev server
    methods: ["GET", "POST"],
    credentials: true
  }
});



io.on("connection", (socket) => {
  console.log("✅ Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});

app.get("/", (req, res) => {
  res.send("✅ Backend is running");
});

server.listen(4000, () => {
  console.log("🚀 Server is running on port 4000");
});
