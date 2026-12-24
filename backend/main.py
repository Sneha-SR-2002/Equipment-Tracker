
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
from database import insert_equipment, get_equipment, update_equipment, delete_equipment
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

connected_clients = []


class equipment(BaseModel):
    name: str
    type: str
    status: str


class LoginDetails(BaseModel):
    email: str
    password: str


@app.get("/")
def home():
    return {"message": "Equipment Tracker backend is running"}


@app.post("/equipment")
async def add_equipment(item: equipment):

    insert_equipment(item.name, item.type, item.status)

    await send_updates()

    return {"message": "Equipment added successfully"}


@app.get("/equipment")
def read_equipment():

    rows = get_equipment()

    return rows


@app.websocket("/ws")
async def websocket_connection(websocket: WebSocket):

    await websocket.accept()

    connected_clients.append(websocket)

    print("New client connected:", len(connected_clients))

    try:
        while True:
            await websocket.receive_text()

    except WebSocketDisconnect:

        if websocket in connected_clients:
            connected_clients.remove(websocket)

        print("Client disconnected:", len(connected_clients))


async def send_updates():

    print("Sending updates to:", len(connected_clients), "clients")

    for client in connected_clients.copy():

        try:
            await client.send_text("equipment_updated")

        except Exception as error:

            print("WebSocket error:", error)

            if client in connected_clients:
                connected_clients.remove(client)


@app.put("/equipment/{equipment_id}")
async def edit_equipment(equipment_id: int, item: equipment):

    update_equipment(
        equipment_id,
        item.name,
        item.type,
        item.status
    )

    await send_updates()

    return {"message": "Equipment updated successfully"}


@app.delete("/equipment/{equipment_id}")
async def remove_equipment(equipment_id: int):

    delete_equipment(equipment_id)

    await send_updates()

    return {"message": "Equipment deleted successfully"}


@app.post("/login")
def login(user: LoginDetails):

    if user.email == "demo@equitrack.com" and user.password == "123456":
        return {"message": "Login successful"}

    return {"message": "Invalid email or password"}
