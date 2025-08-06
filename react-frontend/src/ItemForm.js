import React, { useEffect, useState } from 'react';

function ItemForm({ onSave, item }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (item) {
            setName(item.name);
            setDescription(item.description);
        } else {
            setName('');
            setDescription('');
        }
    }, [item]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const itemData = { name, description };
        if (item?.id) itemData.id = item.id;
        onSave(itemData);
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
            <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ marginRight: '0.5rem' }}
            />
            <input
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                style={{ marginRight: '0.5rem' }}
            />
            <button type="submit">{item ? "Update" : "Add"}</button>
        </form>
    );
}

export default ItemForm;
