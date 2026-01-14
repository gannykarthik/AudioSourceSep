import WebSocket, { WebSocketServer } from "ws";
import axios from "axios";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws: WebSocket) => {
  ws.on("message", async (msg: WebSocket.RawData) => {
    const audio = JSON.parse(msg.toString());

    const res = await axios.post(
      "http://localhost:8000/separate",
      { audio }
    );

    ws.send(JSON.stringify(res.data));
  });
});

console.log("Backend WebSocket running on port 8080");
