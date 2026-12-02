import fastapi
import uvicorn

app = fastapi.FastAPI()

@app.get("/app/login/{systempasskey}/{userid}/{password}")
async def read_root(systempasskey: str, userid: str, password: str):
    if systempasskey != "your_system_passkey":
        return {"error": "101"}
    return {"ok": True}



if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)