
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

### Backend

Open the backend folder in the terminal and run:


pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000

### Frontend

Open another terminal and go to the frontend folder.

Run:

npm install
npm run dev

Open the local link shown in the terminal to use the application.

## Database

I used SQLite to store the equipment details.

## Real-Time Updates

I used WebSockets so that changes made in one browser tab are automatically shown in other open tabs.
