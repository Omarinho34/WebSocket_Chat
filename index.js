import express from 'express';
import { Server } from "socket.io";
import { createServer } from 'node:http';

// créer une application express
const app = express();
// Créer un serveur HTTP
const server = createServer(app)
// Créer une instance de Socket.IO en liant le serveur HTTP
const io = new Server(server)

// Servir les fichiers statiques depuis le dossier "public"
app.use(express.static("public"));

// Si une connection est établie
io.on("connection", (socket) => {
    // Afficher un message dans la console
    console.log('user connected');

    // Ecouter l'événement "new message"
    socket.on("new message", (args) => {
        console.log(args)
        // Emettre l'événement "new message" à tous les clients sauf l'émetteur
        socket.broadcast.emit("new message", args);
    });

    // Si la connection est perdue
    socket.on('disconnect', function () {
        console.log('user disconnected');
    });
});

server.listen(8000);