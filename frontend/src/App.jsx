
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchContacts() {
      try {
        const response = await fetch('/api/contacts');

        if (!response.ok) {
          throw new Error('Failed to retrieve contacts');
        }

        const data = await response.json();
        setContacts(data);
      } catch (error) {
        setError(error.message);
      }
    }

    fetchContacts();
  }, []);

  function handleEdit(contact) {
    setError('');
    setEditingId(contact._id);
    setName(contact.name);
    setPhone(contact.phone);
    setEmail(contact.email || '');
  }

  async function handleDelete(id) {
    setError('');

    try {
      const response = await fetch(`/api/contacts/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete contact');
      }

      setContacts((prevContacts) =>
        prevContacts.filter((contact) => contact._id !== id)
      );

    } catch (error) {
      setError(error.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim()) {
      setError('Name and phone are required');
      return;
    }

    if (!/^\+?[0-9]{7,15}$/.test(phone.trim())) {
      setError('Please enter a valid phone number');
      return;
    }

    const newContact = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim()
    };

    const url = editingId
      ? `/api/contacts/${editingId}`
      : '/api/contacts';

    const method = editingId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newContact)
      });

      if (!response.ok) {
        throw new Error('Failed to save contact');
      }

      const savedContact = await response.json();

      if (editingId) {
        setContacts((prevContacts) =>
          prevContacts.map((contact) =>
            contact._id === editingId ? savedContact : contact
          )
        );
      } else {
        setContacts((prevContacts) => [...prevContacts, savedContact]);
      }

      setName('');
      setPhone('');
      setEmail('');
      setEditingId(null);

    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h1>Contact Manager</h1>

      {error && (
        <p role="alert" style={{ color: 'red' }}>
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          aria-label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone"
          aria-label="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          aria-label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          {editingId ? 'Update Contact' : 'Add Contact'}
        </button>
      </form>

      <section>
        <h2>Contacts</h2>

        <ul>
          {contacts.map((contact) => (
            <li key={contact._id}>
              <h3>{contact.name}</h3>
              <p>Phone: {contact.phone}</p>
              <p>Email: {contact.email || 'Not provided'}</p>

              <button
                type="button"
                onClick={() => handleEdit(contact)}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDelete(contact._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
