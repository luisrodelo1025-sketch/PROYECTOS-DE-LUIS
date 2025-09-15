import React from 'react';
import { Contact, ContactRole } from '../types';
// FIX: Removed unused 'UserIcon' import which was causing an error as it's not exported from './Icons'.
import { EditIcon, TrashIcon, EmailIcon, PhoneIcon } from './Icons';

interface ContactItemProps {
    contact: Contact;
    onEdit: (contact: Contact) => void;
    onDelete: (id: string) => void;
}

const roleColors: Record<ContactRole, string> = {
    [ContactRole.PROMOTER]: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    [ContactRole.VENUE_OWNER]: 'bg-green-500/20 text-green-300 border-green-500/30',
    [ContactRole.DJ]: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    [ContactRole.SOUND_ENGINEER]: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    [ContactRole.BOOKING_AGENT]: 'bg-red-500/20 text-red-300 border-red-500/30',
    [ContactRole.OTHER]: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
};

export const ContactItem: React.FC<ContactItemProps> = ({ contact, onEdit, onDelete }) => {
    return (
        <div className="bg-gray-800/50 rounded-lg border border-gray-700 shadow-lg hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 flex flex-col">
            <div className="p-5 flex-grow">
                <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold font-teko tracking-wide text-white">{contact.name}</h3>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${roleColors[contact.role] || roleColors[ContactRole.OTHER]}`}>
                        {contact.role}
                    </span>
                </div>
                
                <div className="mt-4 space-y-3 text-gray-400">
                    {contact.email && (
                         <div className="flex items-center space-x-2">
                            <EmailIcon className="w-5 h-5 text-gray-500" />
                            <a href={`mailto:${contact.email}`} className="hover:text-cyan-400 transition-colors">{contact.email}</a>
                        </div>
                    )}
                    {contact.phone && (
                        <div className="flex items-center space-x-2">
                           <PhoneIcon className="w-5 h-5 text-gray-500" />
                            <span>{contact.phone}</span>
                        </div>
                    )}
                </div>

                {contact.notes && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                        <p className="text-sm text-gray-300 italic">"{contact.notes}"</p>
                    </div>
                )}
            </div>

            <div className="bg-gray-800 p-3 flex justify-end space-x-2 rounded-b-lg">
                <button 
                    onClick={() => onEdit(contact)}
                    className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-md transition-colors"
                    aria-label="Edit Contact"
                >
                    <EditIcon className="w-5 h-5" />
                </button>
                <button 
                    onClick={() => onDelete(contact.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-gray-700 rounded-md transition-colors"
                    aria-label="Delete Contact"
                >
                    <TrashIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};
