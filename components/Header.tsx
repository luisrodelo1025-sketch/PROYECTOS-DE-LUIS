
import React from 'react';
import { MusicNoteIcon } from './Icons';

interface HeaderProps {
    onAddNew: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddNew }) => {
    return (
        <header className="bg-gray-900/50 backdrop-blur-sm border-b border-cyan-500/20 sticky top-0 z-10">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <MusicNoteIcon className="w-8 h-8 text-cyan-400" />
                    <h1 className="text-4xl font-teko font-bold tracking-wider text-white">
                        DJ GIG<span className="text-cyan-400">NET</span>
                    </h1>
                </div>
            </div>
        </header>
    );
};
