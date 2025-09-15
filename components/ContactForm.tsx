
import React, { useState, useEffect } from 'react';
import { Contact, ContactRole } from '../types';

interface ContactFormProps {
    contact: Contact | null;
    onSave: (contact: Contact) => void;
    onClose: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ contact, onSave, onClose }) => {
    const [formData, setFormData] = useState<Omit<Contact, 'id'>>({
        name: '',
        role: ContactRole.OTHER,
        email: '',
        phone: '',
        notes: '',
    });

    useEffect(() => {
        if (contact) {
            setFormData({
                name: contact.name,
                role: contact.role,
                email: contact.email || '',
                phone: contact.phone || '',
                notes: contact.notes || '',
            });
        }
    }, [contact]);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!formData.name){
            alert("Name is required.");
            return;
        }
        onSave({
            ...formData,
            id: contact?.id || '',
        });
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-lg border border-gray-700 animate-fade-in" onClick={(e) => e.stopPropagation()}>
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-6 font-teko text-white">{contact ? 'Edit Contact' : 'Add New Contact'}</h2>
                        
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required
                                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500" />
                            </div>
                            
                            <div>
                                <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-1">Role</label>
                                <select name="role" id="role" value={formData.role} onChange={handleChange}
                                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500">
                                    {Object.values(ContactRole).map(role => (
                                        <option key={role} value={role}>{role}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange}
                                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500" />
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">Phone</label>
                                <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange}
                                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500" />
                            </div>

                             <div>
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-300 mb-1">Notes</label>
                                <textarea name="notes" id="notes" value={formData.notes} onChange={handleChange} rows={3}
                                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"></textarea>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-900/50 px-6 py-4 flex justify-end space-x-3 rounded-b-lg">
                        <button type="button" onClick={onClose} className="py-2 px-4 rounded-md text-gray-300 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="py-2 px-4 rounded-md text-gray-900 font-semibold bg-cyan-400 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-400 transition-colors">
                            Save Contact
                        </button>
                    </div>
                </form>
            </div>
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fade-in {
                    animation: fade-in 0.2s ease-out forwards;
                }
            `}</style>
        </div>
    );
};
