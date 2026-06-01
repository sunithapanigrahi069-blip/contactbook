
import React, { useEffect, useState } from 'react';
import "./App.css";
import API from "./api";
import ContactForm from "./ContactForm";
import ContactList from './ContactList';

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [editContact, setEditContact] = useState(null);
  console.log(editContact)
 
  const fetchContacts = async () => {
    const res = await API.get("/");
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Add contact
  const addContact = async (data) => {
    await API.post("/", data);
    fetchContacts();
  };

  // Delete contact
  const deleteContacts = async (id) => {
    await API.delete(`/${id}`);
    fetchContacts();
  };
//update contacts 
  const UpdateContacts = async (date) => {
    await API.put(`${editContact._id}`, date);
    setEditContact(null);
    fetchContacts();
  };
  return (
    <div>
      <ContactForm onSubmit={editContact ? UpdateContacts :addContact} 
      existing={editContact} />

      <ContactList 
        contacts={contacts} 
        onDelete={deleteContacts} 
        onEdit={setEditContact}
      />
    </div>
  );
};

export default App;