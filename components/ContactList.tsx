
import React from 'react';
import { Contact } from '../types';
import { ContactItem } from './ContactItem';

interface ContactListProps {
    contacts: Contact[];
    onEdit: (contact: Contact) => void;
    onDelete: (id: string) => void;
}

export const ContactList: React.FC<ContactListProps> = ({ contacts, onEdit, onDelete }) => {
    if (contacts.length === 0) {
        return (
            <div className="text-center py-16 px-4 bg-gray-800/50 rounded-lg border-2 border-dashed border-gray-700">
                <h2 className="text-2xl font-semibold text-gray-400">No Contacts Found</h2>
                <p className="text-gray-500 mt-2">Try adjusting your search or filters, or add a new contact.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contacts.map(contact => (
                <ContactItem 
                    key={contact.id} 
                    contact={contact} 
                    onEdit={onEdit} 
                    onDelete={onDelete} 
                />
            ))}
        </div>
    );
};
