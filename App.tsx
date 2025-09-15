
import React, { useState, useMemo, useCallback } from 'react';
import { Contact, ContactRole } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Header } from './components/Header';
import { ContactList } from './components/ContactList';
import { ContactForm } from './components/ContactForm';
import { SearchBar } from './components/SearchBar';
import { PlusIcon } from './components/Icons';

const initialContacts: Contact[] = [
    {
        id: '1',
        name: 'Jane Doe',
        role: ContactRole.PROMOTER,
        email: 'jane.doe@email.com',
        phone: '123-456-7890',
        notes: 'Specializes in techno events. Knows the owner of "The Underground".',
    },
    {
        id: '2',
        name: 'John Smith',
        role: ContactRole.VENUE_OWNER,
        email: 'john.s@venue.com',
        phone: '098-765-4321',
        notes: 'Owner of "Club Electric". Looking for house DJs on Fridays.',
    },
    {
        id: '3',
        name: 'Alex Ray',
        role: ContactRole.DJ,
        email: 'alex.ray@music.com',
        phone: '555-555-5555',
        notes: 'Resident DJ at "The Loft". Good for back-to-back sets.',
    }
];

const App: React.FC = () => {
    const [contacts, setContacts] = useLocalStorage<Contact[]>('dj-contacts', initialContacts);
    const [editingContact, setEditingContact] = useState<Contact | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState<ContactRole | 'ALL'>('ALL');

    const handleAddNew = useCallback(() => {
        setEditingContact(null);
        setIsFormOpen(true);
    }, []);

    const handleEdit = useCallback((contact: Contact) => {
        setEditingContact(contact);
        setIsFormOpen(true);
    }, []);

    const handleDelete = useCallback((id: string) => {
        if (window.confirm('Are you sure you want to delete this contact?')) {
            setContacts(prev => prev.filter(c => c.id !== id));
        }
    }, [setContacts]);

    const handleSave = useCallback((contact: Contact) => {
        if (editingContact) {
            setContacts(prev => prev.map(c => c.id === contact.id ? contact : c));
        } else {
            setContacts(prev => [...prev, { ...contact, id: Date.now().toString() }]);
        }
        setIsFormOpen(false);
        setEditingContact(null);
    }, [editingContact, setContacts]);

    const handleCloseForm = useCallback(() => {
        setIsFormOpen(false);
        setEditingContact(null);
    }, []);

    const filteredContacts = useMemo(() => {
        return contacts
            .filter(contact => {
                if (filterRole === 'ALL') return true;
                return contact.role === filterRole;
            })
            .filter(contact => {
                return contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       (contact.notes && contact.notes.toLowerCase().includes(searchTerm.toLowerCase()));
            });
    }, [contacts, searchTerm, filterRole]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 selection:bg-cyan-500 selection:text-black">
            <div className="fixed inset-0 bg-grid-pattern opacity-10"></div>
            <div className="relative isolate">
                <Header onAddNew={handleAddNew} />
                <main className="container mx-auto px-4 py-8">
                    <SearchBar 
                        searchTerm={searchTerm} 
                        setSearchTerm={setSearchTerm} 
                        filterRole={filterRole} 
                        setFilterRole={setFilterRole} 
                    />
                    <ContactList 
                        contacts={filteredContacts} 
                        onEdit={handleEdit} 
                        onDelete={handleDelete} 
                    />

                    {isFormOpen && (
                        <ContactForm 
                            contact={editingContact}
                            onSave={handleSave}
                            onClose={handleCloseForm}
                        />
                    )}
                </main>
            </div>
             <button
                onClick={handleAddNew}
                className="fixed bottom-6 right-6 bg-cyan-400 text-gray-900 rounded-full p-4 shadow-lg hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400 transition-transform duration-200 hover:scale-110"
                aria-label="Add New Contact"
            >
                <PlusIcon className="w-8 h-8" />
            </button>
        </div>
    );
};

export default App;
