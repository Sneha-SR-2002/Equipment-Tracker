
import { useState, useEffect } from 'react';
import { Search, Pencil, Trash2 } from 'lucide-react';
import './Dashboard.css';

function Dashboard() {

    const [equipment, setEquipment] = useState([]);

    const [editEquipment, setEditEquipment] = useState(null);
    const [isAdding, setIsAdding] = useState(false);

    const [editName, setEditName] = useState('');
    const [editType, setEditType] = useState('');
    const [editStatus, setEditStatus] = useState('Stock');

    const [searchText, setSearchText] = useState('');


    async function loadEquipment() {

        const response = await fetch('http://127.0.0.1:8000/equipment');

        if (response.ok) {
            const data = await response.json();
            setEquipment(data);
        } else {
            alert('Could not load equipment');
        }
    }


    useEffect(() => {

        loadEquipment();

        const socket = new WebSocket('ws://127.0.0.1:8000/ws');

        socket.onopen = () => {
            console.log('WebSocket connected!');
        };

        socket.onmessage = (event) => {

            console.log('Message received:', event.data);

            if (event.data === 'equipment_updated') {
                loadEquipment();
            }
        };

        socket.onerror = (error) => {
            console.log('WebSocket error:', error);
        };

        socket.onclose = () => {
            console.log('WebSocket disconnected');
        };

        return () => {
            socket.close();
        };

    }, []);


    async function deleteEquipment(id) {

        const response = await fetch(`http://127.0.0.1:8000/equipment/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadEquipment();
        } else {
            alert('Could not delete equipment');
        }
    }


    function handleEdit(item) {

        setEditEquipment(item);
        setEditName(item.name);
        setEditType(item.type);
        setEditStatus(item.status);

        setIsAdding(false);
    }


    async function handleSave() {

        const response = await fetch(`http://127.0.0.1:8000/equipment/${editEquipment.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: editName,
                type: editType,
                status: editStatus
            })
        });

        if (response.ok) {
            await loadEquipment();
            setEditEquipment(null);
        } else {
            alert('Could not update equipment');
        }
    }


    function handleAdd() {

        setEditName('');
        setEditType('');
        setEditStatus('Stock');

        setEditEquipment(null);
        setIsAdding(true);
    }


    async function handleAddSave() {

        if (editName.trim() === '' || editType.trim() === '') {
            alert('Please enter equipment name and type');
            return;
        }

        const response = await fetch('http://127.0.0.1:8000/equipment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: editName,
                type: editType,
                status: editStatus
            })
        });

        if (response.ok) {
            await loadEquipment();

            setIsAdding(false);
            setEditName('');
            setEditType('');
            setEditStatus('Stock');
        } else {
            alert('Could not add equipment');
        }
    }


    function handleCancel() {

        setEditEquipment(null);
        setIsAdding(false);
    }


    const filteredEquipment = equipment.filter((item) => {

        return (
            item.name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.type.toLowerCase().includes(searchText.toLowerCase())
        );
    });


    return (

        <div className="dashboard">

            <div className="dashboard-actions">

                <div className="search-box">

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search equipment..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />

                </div>

                <button
                    className="add-button"
                    onClick={handleAdd}
                >
                    + Add
                </button>

            </div>


            {(editEquipment || isAdding) && (

                <div className="edit-form">

                    <h3>
                        {isAdding ? 'Add Equipment' : 'Edit Equipment'}
                    </h3>

                    <input
                        type="text"
                        placeholder="Equipment name"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Equipment type"
                        value={editType}
                        onChange={(e) => setEditType(e.target.value)}
                    />

                    <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                    >
                        <option value="Stock">In Stock</option>
                        <option value="Out of Stock">Out of Stock</option>
                    </select>

                    {isAdding ? (

                        <button onClick={handleAddSave}>
                            Add Equipment
                        </button>

                    ) : (

                        <button onClick={handleSave}>
                            Save
                        </button>

                    )}

                    <button onClick={handleCancel}>
                        Cancel
                    </button>

                </div>

            )}


            <div className="equipment-list">

                {filteredEquipment.map((item) => (

                    <div className="equipment-card" key={item.id}>

                        <div className="card-header">

                            <Pencil
                                size={18}
                                className="edit-icon"
                                onClick={() => handleEdit(item)}
                            />

                        </div>

                        <div className="equipment-details">

                            <h3>{item.name}</h3>

                            <p>Type: {item.type}</p>

                            {item.status.toLowerCase() === 'stock' && (
                                <p className="stock">In Stock</p>
                            )}

                            {item.status.toLowerCase() === 'out of stock' && (
                                <p className="out-of-stock">Out of Stock</p>
                            )}

                        </div>

                        <div className="delete-action">

                            <Trash2
                                size={18}
                                className="delete-icon"
                                onClick={() => deleteEquipment(item.id)}
                            />

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default Dashboard;
