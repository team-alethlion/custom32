export interface Activity {
  id: string;
  type: 'added' | 'created' | 'update' | 'other';
  description: string; // e.g., "Santi Cazorla was added to contacts"
  timestamp: string;
  icon: string; // Material icon name
  iconColor: string; // Tailwind color class
}

export interface Ticket {
  id: string;
  title: string;
  status: 'Open' | 'Closed' | 'Pending';
  type: string; // e.g., "Question"
  priority: 'Low' | 'Medium' | 'High';
  assignedTo: string;
  assignedToAvatar: string; // Initials or URL
  requestDate: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string; // Primary email
  secondaryEmail?: string;
  phone: string;
  avatar: string;
  dateCreated: string;
  organization: string;
  organizationLogo: string;
  tags: Tag[];
  latestUpdate: string;
  status: 'Slow response' | 'Fast Response' | 'No response';
  description: string;
  location: string;
  assignee: string;
  assigneeAvatar: string; // Initials
  languageSpoken: string;
  firstContact: string;
  timezone: string;
  ticketsCount: number;
  overdueTicketsCount: number;
  avgResponseTime: string;
  totalResponseTime: string;
  activities: Activity[];
  activeTickets: Ticket[];
  isPinned?: boolean; // For "Pinned Tickets" section
}

export interface Tag {
  label: string;
  colorClass: string; // Tailwind class for badge styling
}
