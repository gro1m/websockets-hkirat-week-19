import express from "express";
import http from "http";
import { WebSocketServer } from "ws";

const app = express();
const port = 3000;

const server = http.createServer(app);

const wss = new WebSocketServer({ server });

wss.on("connection", async (ws: { on: (arg0: string, arg1: (message: string) => void) => void; send: (arg0: string) => void; }, _req: any) => {
    ws.on("message", (message: string) => {
        console.log("received: %s", message);
        ws.send(`Hello, you sent -> ${message}`);
    });
});

app.get("/health", (req: any, res: { json: (arg0: { msg: string; }) => void; }) => {
    res.json({msg: "I am healthy"})
})

server.listen(port);