import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ItemForm from './ItemForm';
import ItemList from './ItemList';

const API_URL = "http://localhost:8000/api/items";

function App() {
    const [items, setItems] = useState([]);
    const [editingItem, setEditingItem] = useState(null);

    const fetchItems = async () => {
        const res = await axios.get(API_URL);
        setItems(res.data);
    };

    const addItem = async (item) => {
        await axios.post(API_URL, item);
        fetchItems();
    };

    const updateItem = async (item) => {
        await axios.put(`${API_URL}/${item.id}`, item);
        fetchItems();
        setEditingItem(null);
    };

    const deleteItem = async (id) => {
        await axios.delete(`${API_URL}/${id}`);
        fetchItems();
    };

    useEffect(() => {
        fetchItems();
    }, []);

    return (
        <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'Arial' }}>
            <h2>Item CRUD App</h2>
            <ItemForm onSave={editingItem ? updateItem : addItem} item={editingItem} />
            <ItemList
                items={items}
                onEdit={setEditingItem}
                onDelete={deleteItem}
            />
        </div>
    );
}

export default App;
