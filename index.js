const http=require('http');
const express=require('express');
const app=express();
const server=http.createServer(app);
const path=require('path');
const { Server } = require("socket.io");

app.use(express.static(path.resolve("./public")));

const io=new Server(server);

io.on("connection",(client)=>{
    console.log(`A new user has connected: ${client.id}`);
})



app.get("/",(req,res)=>{
    res.sendFile("./public/index.html");
})


server.listen(3000,()=>{
    console.log("Server is running on PORT:3000");
});