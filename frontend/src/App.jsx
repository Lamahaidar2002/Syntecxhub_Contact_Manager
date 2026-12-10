
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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
      } finally {
        setLoading(false);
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

  function handleCancelEdit() {
    setEditingId(null);
    setName('');
    setPhone('');
    setEmail('');
    setError('');
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this contact?'
    );

    if (!confirmed) return;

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
      if (editingId === id) {
        handleCancelEdit();
      }

    } catch (error) {
      setError(error.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (saving) return;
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
    setSaving(true);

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
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="app-container">
      <h1>Contact Manager</h1>

      {error && (
        <p role="alert" style={{ color: 'red' }}>
          {error}
        </p>
      )}

      <form className="contact-form" onSubmit={handleSubmit}>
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

        <button type="submit" disabled={saving || loading}>
          {saving ? 'Saving...' : editingId ? 'Update Contact' : 'Add Contact'}
        </button>

        {editingId && (
          <button
            type="button"
            className="cancel-button"
            onClick={handleCancelEdit}
            disabled={saving}
          >
            Cancel Editing
          </button>
        )}
      </form>

      <section className="contacts-section">
        <h2>Contacts ({contacts.length})</h2>

        {loading && <p>Loading contacts...</p>}
        {!loading && !error && contacts.length === 0 && (
          <p className="empty-message">
            No contacts yet. Add your first contact!
          </p>
        )}

        <ul className="contacts-list">
          {contacts.map((contact) => (
            <li className="contact-card" key={contact._id}>
              <h3>{contact.name}</h3>
              <p>Phone: {contact.phone}</p>
              <p>Email: {contact.email || 'Not provided'}</p>

              <button
                className="edit-button"
                type="button"
                onClick={() => handleEdit(contact)}
              >
                Edit
              </button>

              <button
                className="delete-button"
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
