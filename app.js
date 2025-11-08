const express = require("express");
const app = express();

const http = require("http");
const path = require("path");
const socketio = require("socket.io");
const server = http.createServer(app);



const io = socketio(server, {
    cors: {
        
        origin: "https://tracker-1ubg.onrender.com", 
        methods: ["GET", "POST"]
    }
});


app.set("view engine", "ejs");
app.use(express.static('public'));

io.on("connection", function(socket) {
    socket.on("send-location", function(data) {
        io.emit("receive-location", { id: socket.id, ...data });
    });

    socket.on("disconnect", function() {
        io.emit("user-disconnected", socket.id);
    });
});

app.get("/", function(req, res) {
    res.render("index");
});


server.listen(5000, () => {
    console.log("Server running on port 5000");
});