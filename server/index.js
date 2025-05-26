// Importa el módulo 'cors'. CORS es un paquete de node.js para proporcionar un middleware Connect/Express
// que se puede usar para habilitar CORS con varias opciones.
import cors from "cors";

// Importa el módulo 'express'. Express es un marco de aplicación web para node.js
// diseñado para construir aplicaciones web y API.
import express from "express";

// Importa las rutas de los usuarios desde el archivo 'users.routes.js'.
import estados from "./routes/estados.routes.js";
// Crea una nueva aplicación Express.
const app = express();

// Usa el middleware CORS. Esto permite o restringe los recursos solicitados en la página web
// para interactuar con los recursos de un dominio diferente.
app.use(cors());

// Usa el middleware express.json(). Este es un middleware incorporado en Express.
// Analiza las solicitudes entrantes con cargas útiles JSON y se basa en body-parser.
app.use(express.json());

// Usa las rutas de los usuarios para cualquier ruta que comienza con '/api'.
app.use("/api", estados);
// Hace que la aplicación escuche en el puerto 3000.
app.listen(3001);

// Imprime un mensaje en la consola que indica que el servidor está funcionando en el puerto 3000.
console.log("server on port", 3001);
