from fastapi import FastAPI, WebSocket, WebSocketDisconnect
import uvicorn


class connectManager:
    def __init__(self):
        self.rooms: dict[str, list[WebSocket]] = {}

    async def connect(self, room: str, websocket: WebSocket):
        await websocket.accept()
        self.rooms.setdefault(room, []).append(websocket)

    def disconnect(self, room: str, websocket: WebSocket):
        if room in self.rooms and websocket in self.rooms[room]:
            self.rooms[room].remove(websocket)
            if not self.rooms[room]:
                del self.rooms[room]

    async def broadcast(self, room: str, message: dict):
        for connection in self.rooms.get(room, []):
            await connection.send_json(message)

app = FastAPI()
connecter = connectManager()

@app.websocket("/app/connect/{systempasskey}/{roomid}/{userid}")
async def read_root(websocket: WebSocket, systempasskey: str, roomid: str, userid: str):
    if systempasskey != "apcsno1":
        await websocket.send_json({"error": "101"})
        await websocket.close()
        return
    await connecter.connect(roomid, websocket)
    try:
        while True:
            data = await websocket.receive_json()
            await connecter.broadcast(roomid, {"user": userid, "message": data})
    except WebSocketDisconnect:
        connecter.disconnect(roomid, websocket)
        await connecter.broadcast(roomid, {"user": userid, "message": "disconnected"})


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)