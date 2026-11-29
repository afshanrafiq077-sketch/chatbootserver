import express from "express";
import http from "http";
import {Server} from "socket.io"; 


const app=express();
const server = http.createServer(app);
const io = new Server(server,{
    cors:{
        origin: "http://localhost:5173",
        methods:["GET","POST"],
        credentials:true
    },
    maxHttpBufferSize:1e7,

});
io.on("connected",(socket)=>{
    console.log("a user connected", socket.id);
    // join a room
    socket.on("join",(roomId)=>{
        socket.join(roomId);
    });
    socket.on("leave",(roomId)=>{
        socket.leave(roomId);
    });
    // broadcast to room
    socket.on("send",(message)=>{
        console.log(message)
        socket.to(message.room).emit("message",message);
    });
});
server.listen(5050,()=>{
    console.log("your server is running on port 5050")
});