export const volunteers = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1 (555) 234-5678', role: 'Team Lead', status: 'Active', avatar: 'SJ', skills: ['First Aid', 'Leadership', 'Logistics'], hoursLogged: 128, tasksCompleted: 34, joinDate: '2024-01-15', location: 'Downtown Hub' },
    { id: 2, name: 'Marcus Chen', email: 'marcus.c@email.com', phone: '+1 (555) 345-6789', role: 'Field Worker', status: 'Active', avatar: 'MC', skills: ['Construction', 'Driving', 'Heavy Lifting'], hoursLogged: 96, tasksCompleted: 28, joinDate: '2024-02-20', location: 'Eastside Center' },
    { id: 3, name: 'Aisha Patel', email: 'aisha.p@email.com', phone: '+1 (555) 456-7890', role: 'Coordinator', status: 'Active', avatar: 'AP', skills: ['Translation', 'Counseling', 'Admin'], hoursLogged: 210, tasksCompleted: 52, joinDate: '2023-11-05', location: 'Northside Office' },
    { id: 4, name: 'David Rodriguez', email: 'david.r@email.com', phone: '+1 (555) 567-8901', role: 'Medical', status: 'On Leave', avatar: 'DR', skills: ['Medical', 'CPR', 'Emergency Response'], hoursLogged: 156, tasksCompleted: 41, joinDate: '2023-12-10', location: 'Medical Camp' },
    { id: 5, name: 'Emily Watson', email: 'emily.w@email.com', phone: '+1 (555) 678-9012', role: 'Tech Support', status: 'Active', avatar: 'EW', skills: ['IT Support', 'Data Entry', 'Communications'], hoursLogged: 74, tasksCompleted: 19, joinDate: '2024-03-01', location: 'Remote' },
    { id: 6, name: 'James Kim', email: 'james.k@email.com', phone: '+1 (555) 789-0123', role: 'Field Worker', status: 'Active', avatar: 'JK', skills: ['Driving', 'Navigation', 'Supply Chain'], hoursLogged: 112, tasksCompleted: 30, joinDate: '2024-01-28', location: 'Westside Depot' },
    { id: 7, name: 'Nina Okafor', email: 'nina.o@email.com', phone: '+1 (555) 890-1234', role: 'Coordinator', status: 'Inactive', avatar: 'NO', skills: ['Event Planning', 'PR', 'Fundraising'], hoursLogged: 45, tasksCompleted: 12, joinDate: '2024-04-10', location: 'Downtown Hub' },
    { id: 8, name: 'Tom Bradley', email: 'tom.b@email.com', phone: '+1 (555) 901-2345', role: 'Team Lead', status: 'Active', avatar: 'TB', skills: ['Leadership', 'Mentoring', 'Strategy'], hoursLogged: 189, tasksCompleted: 47, joinDate: '2023-09-15', location: 'Southside Center' },
];

export const tasks = [
    { id: 1, title: 'Food Distribution Drive', description: 'Organize and distribute food packages at the downtown community center', status: 'In Progress', priority: 'High', assignedTo: 'Sarah Johnson', dueDate: '2026-05-02', category: 'Food Security', progress: 65, volunteers: 8 },
    { id: 2, title: 'Medical Camp Setup', description: 'Set up temporary medical camp at Eastside Park for free health checkups', status: 'Pending', priority: 'Critical', assignedTo: 'David Rodriguez', dueDate: '2026-05-05', category: 'Healthcare', progress: 20, volunteers: 12 },
    { id: 3, title: 'Shelter Renovation', description: 'Renovate the community shelter with new bedding and heating systems', status: 'In Progress', priority: 'High', assignedTo: 'Marcus Chen', dueDate: '2026-05-10', category: 'Shelter', progress: 45, volunteers: 6 },
    { id: 4, title: 'Youth Mentoring Program', description: 'Launch weekly mentoring sessions for at-risk youth in the community', status: 'Completed', priority: 'Medium', assignedTo: 'Tom Bradley', dueDate: '2026-04-25', category: 'Education', progress: 100, volunteers: 4 },
    { id: 5, title: 'Clean Water Initiative', description: 'Install water purification units at three community locations', status: 'Pending', priority: 'Critical', assignedTo: 'James Kim', dueDate: '2026-05-08', category: 'Water & Sanitation', progress: 10, volunteers: 5 },
    { id: 6, title: 'Digital Literacy Workshop', description: 'Conduct computer basics and internet safety workshops for seniors', status: 'In Progress', priority: 'Low', assignedTo: 'Emily Watson', dueDate: '2026-05-15', category: 'Education', progress: 50, volunteers: 3 },
    { id: 7, title: 'Emergency Supply Stockpile', description: 'Inventory and restock emergency supply kits across all centers', status: 'Pending', priority: 'Medium', assignedTo: 'Aisha Patel', dueDate: '2026-05-12', category: 'Emergency Prep', progress: 0, volunteers: 4 },
    { id: 8, title: 'Community Garden Project', description: 'Establish a community garden for sustainable food production', status: 'Completed', priority: 'Low', assignedTo: 'Nina Okafor', dueDate: '2026-04-20', category: 'Food Security', progress: 100, volunteers: 10 },
];

export const communityNeeds = [
    { id: 1, category: 'Food Security', urgency: 'High', affectedPeople: 2400, status: 'Active', trend: 'increasing', description: 'Growing demand for food assistance in underserved neighborhoods', score: 87 },
    { id: 2, category: 'Healthcare Access', urgency: 'Critical', affectedPeople: 1800, status: 'Active', trend: 'stable', description: 'Limited access to primary healthcare services for uninsured residents', score: 92 },
    { id: 3, category: 'Housing & Shelter', urgency: 'Critical', affectedPeople: 950, status: 'Active', trend: 'increasing', description: 'Shortage of affordable housing and emergency shelter space', score: 95 },
    { id: 4, category: 'Education & Training', urgency: 'Medium', affectedPeople: 3200, status: 'Active', trend: 'stable', description: 'Need for job training programs and digital literacy workshops', score: 68 },
    { id: 5, category: 'Mental Health', urgency: 'High', affectedPeople: 1500, status: 'Active', trend: 'increasing', description: 'Rising demand for mental health counseling and support groups', score: 81 },
    { id: 6, category: 'Water & Sanitation', urgency: 'Medium', affectedPeople: 800, status: 'Resolved', trend: 'decreasing', description: 'Clean water access issues in specific community zones', score: 45 },
    { id: 7, category: 'Transportation', urgency: 'Low', affectedPeople: 2100, status: 'Active', trend: 'stable', description: 'Limited public transit options for elderly and disabled community members', score: 55 },
    { id: 8, category: 'Child Care', urgency: 'High', affectedPeople: 1200, status: 'Active', trend: 'increasing', description: 'Insufficient affordable childcare options for working families', score: 78 },
];

export const dashboardStats = {
    totalVolunteers: 248,
    activeVolunteers: 186,
    totalHoursLogged: 12450,
    tasksCompleted: 156,
    pendingTasks: 23,
    communitiesServed: 18,
    impactScore: 94,
    needsIdentified: 42,
};

export const monthlyActivity = [
    { month: 'Oct', volunteers: 120, hours: 890, tasks: 18 },
    { month: 'Nov', volunteers: 145, hours: 1050, tasks: 22 },
    { month: 'Dec', volunteers: 160, hours: 1200, tasks: 25 },
    { month: 'Jan', volunteers: 178, hours: 1380, tasks: 28 },
    { month: 'Feb', volunteers: 195, hours: 1520, tasks: 31 },
    { month: 'Mar', volunteers: 220, hours: 1680, tasks: 35 },
    { month: 'Apr', volunteers: 248, hours: 1890, tasks: 38 },
];

export const needsByCategory = [
    { name: 'Food Security', value: 28, color: '#2563eb' },
    { name: 'Healthcare', value: 22, color: '#7c3aed' },
    { name: 'Housing', value: 18, color: '#db2777' },
    { name: 'Education', value: 15, color: '#ea580c' },
    { name: 'Mental Health', value: 10, color: '#16a34a' },
    { name: 'Other', value: 7, color: '#64748b' },
];

export const recentActivities = [
    { id: 1, action: 'New volunteer registered', user: 'Alex Thompson', time: '5 min ago', type: 'volunteer' },
    { id: 2, action: 'Task completed', user: 'Sarah Johnson', time: '12 min ago', type: 'task', detail: 'Food Distribution Drive' },
    { id: 3, action: 'Need assessment updated', user: 'AI Analysis Engine', time: '25 min ago', type: 'analysis', detail: 'Healthcare Access score updated' },
    { id: 4, action: 'Volunteer hours logged', user: 'Marcus Chen', time: '1 hour ago', type: 'hours', detail: '4.5 hours at Eastside Center' },
    { id: 5, action: 'New task created', user: 'Aisha Patel', time: '2 hours ago', type: 'task', detail: 'Emergency Supply Stockpile' },
    { id: 6, action: 'Community need identified', user: 'AI Analysis Engine', time: '3 hours ago', type: 'analysis', detail: 'Child Care demand spike detected' },
];

export const aiInsights = [
    { id: 1, title: 'Volunteer Shortage Alert', description: 'Medical volunteers needed — only 3 available for 12 upcoming health camp slots. Recommend urgent recruitment drive.', type: 'warning', confidence: 94 },
    { id: 2, title: 'Optimal Task Scheduling', description: 'AI suggests shifting weekend food drives to 10 AM–2 PM based on community traffic analysis. Expected 35% increase in reach.', type: 'suggestion', confidence: 87 },
    { id: 3, title: 'Emerging Need Detected', description: 'Social media analysis indicates rising demand for elder care support in the Westside district. Consider expanding services.', type: 'insight', confidence: 78 },
    { id: 4, title: 'Resource Optimization', description: 'Current supply inventory can be consolidated across 3 centers for 20% cost reduction without impacting service delivery.', type: 'suggestion', confidence: 91 },
];
