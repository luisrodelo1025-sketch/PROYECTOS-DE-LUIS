
export enum ContactRole {
    PROMOTER = 'Promoter',
    VENUE_OWNER = 'Venue Owner',
    DJ = 'DJ',
    SOUND_ENGINEER = 'Sound Engineer',
    BOOKING_AGENT = 'Booking Agent',
    OTHER = 'Other'
}

export interface Contact {
    id: string;
    name: string;
    role: ContactRole;
    email?: string;
    phone?: string;
    notes?: string;
}
