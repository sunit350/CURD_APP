import React from 'react';

function ItemList({ items, onEdit, onDelete }) {
    return (
        <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
            {items.map(item => (
                <li key={item.id} style={{ marginBottom: '0.5rem' }}>
                    <strong>{item.name}:</strong> {item.description}
                    <button onClick={() => onEdit(item)} style={{ marginLeft: '0.5rem' }}>Edit</button>
                    <button onClick={() => onDelete(item.id)} style={{ marginLeft: '0.5rem' }}>Delete</button>
                </li>
            ))}
        </ul>
    );
}

export default ItemList;
