
# Equipment Tracker

This is a simple equipment tracking project I built using React and Python.

The application helps users manage equipment details. Users can add new equipment, view the list, edit details, delete equipment and search for items.

## Features

- Add equipment
- View equipment
- Edit equipment details
- Delete equipment
- Search equipment
- Store equipment details in a database
- Update changes automatically across open browser tabs

## Technologies Used

- React
- JavaScript
- Python
- FastAPI
- SQLite
- WebSocket
- CSS

## How to Run

Backend:

cd backend
pip install -r requirements.txt websockets
uvicorn main:app --reload

Frontend:

cd frontend
npm install
npm run dev

## Note
The login screen is a UI demo and does not authenticate yet.

## Database

I used SQLite to store the equipment details.

## Real-Time Updates

I used WebSockets so that changes made in one browser tab are automatically shown in other open tabs.
