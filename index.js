const express = require("express");
const http = require("http");
const { join } = require("path");
const app = express();
const { Server } = require("socket.io");
const server = http.createServer(app);
require("dotenv").config();
const port = process.env.PORT;
// const cors = require("cors");
const io = new Server(
  server,
  //   {
  //   cors: {
  //     origin: "https://mohamed07716.github.io/frontend-socket-app/",
  //   },
  // }
);

// app.use(cors());

app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

io.on("connection", (socket) => {
  console.log("A User Connected");

  socket.on("message", (msg) => {
    // console.log("message: ", msg);
    io.emit("send_messages_to_all_users", msg);
  });

  socket.on("typing", () => {
    socket.broadcast.emit("show_typing_status");
  });

  socket.on("stop_typing", () => {
    socket.broadcast.emit("clear_typing_status");
  });
  socket.on("disconnect", (s) => {
    console.log(`User with id =>> ${s.id} left chat`);
  });
});

server.listen(port, () => {
  console.log("listen on =>> ", port);
});
