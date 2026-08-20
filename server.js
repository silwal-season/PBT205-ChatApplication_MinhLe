const express = require("express");
const http = require("http");
const socket = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socket(server);

app.use(express.static("public"));

io.on("connection", (user) => {

    console.log("User connected");

    user.on("chat message", (msg) => {
        io.emit("chat message", msg);
    });

    user.on("disconnect", () => {
        console.log("User disconnected");
    });

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});