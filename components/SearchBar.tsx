
import React from 'react';
import { ContactRole } from '../types';
import { SearchIcon } from './Icons';

interface SearchBarProps {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    filterRole: ContactRole | 'ALL';
    setFilterRole: (role: ContactRole | 'ALL') => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, setSearchTerm, filterRole, setFilterRole }) => {
    return (
        <div className="mb-8 p-4 bg-gray-800/50 rounded-lg border border-gray-700 flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative w-full sm:w-2/3">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <SearchIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    placeholder="Search by name or notes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                />
            </div>
            <div className="w-full sm:w-1/3">
                <select
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value as ContactRole | 'ALL')}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                >
                    <option value="ALL">All Roles</option>
                    {Object.values(ContactRole).map(role => (
                        <option key={role} value={role}>{role}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};
