// Sample attachment files for demo purposes
const sampleAttachments = {
  designFiles: [
    {
      id: "att-1",
      name: "homepage-mockup.png",
      type: "image/png",
      size: 2457600,
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%234F46E5' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EHomepage Mockup%3C/text%3E%3C/svg%3E",
      uploadedAt: new Date("2024-01-15"),
      uploadedBy: "user001",
    },
    {
      id: "att-2",
      name: "design-system.pdf",
      type: "application/pdf",
      size: 1024000,
      url: "#",
      uploadedAt: new Date("2024-01-16"),
      uploadedBy: "user001",
    },
    {
      id: "att-3",
      name: "wireframes.fig",
      type: "application/octet-stream",
      size: 512000,
      url: "#",
      uploadedAt: new Date("2024-01-17"),
      uploadedBy: "user002",
    },
  ],
  requirements: [
    {
      id: "att-4",
      name: "requirements.docx",
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      size: 204800,
      url: "#",
      uploadedAt: new Date("2024-01-10"),
      uploadedBy: "user002",
    },
  ],
  migrationFiles: [
    {
      id: "att-5",
      name: "migration-plan.pdf",
      type: "application/pdf",
      size: 819200,
      url: "#",
      uploadedAt: new Date("2024-01-05"),
      uploadedBy: "user001",
    },
    {
      id: "att-6",
      name: "backup-script.sh",
      type: "text/plain",
      size: 4096,
      url: "data:text/plain,#!/bin/bash%0A# Backup script%0Aecho 'Running backup...'",
      uploadedAt: new Date("2024-01-06"),
      uploadedBy: "user001",
    },
    {
      id: "att-7",
      name: "database-schema.png",
      type: "image/png",
      size: 1536000,
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%2310B981' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-size='20' fill='white' text-anchor='middle' dy='.3em'%3EDatabase Schema%3C/text%3E%3C/svg%3E",
      uploadedAt: new Date("2024-01-07"),
      uploadedBy: "user002",
    },
  ],
};

const rowdata = [
  {
    id: 1,
    name: "Website Redesign",
    notes: "Complete homepage",
    assignee: "John Smith",
    status: "In Progress",
    attachments: sampleAttachments.designFiles,
    attachmentSummary: "Design files",
    assigneeColor: "#3B82F6", // Hex color
  },
  {
    id: 2,
    name: "Mobile App Development",
    notes: "iOS versions",
    assignee: "Sarah Johnson",
    status: "Todo",
    attachments: sampleAttachments.requirements,
    attachmentSummary: "Requirements document",
    assigneeColor: "#10B981", // Hex color
  },
  {
    id: 3,
    name: "Database Migration",
    notes: "Move to new cloud",
    assignee: "Mike Chen",
    status: "Done",
    attachments: sampleAttachments.migrationFiles,
    attachmentSummary: "Migration & backups",
    assigneeColor: "#EF4444", // Hex color
  },
  {
    id: 4,
    name: "User Authentication",
    notes: "Implement OAuth & 2FA",
    assignee: "Emily Davis",
    status: "In Progress",
    attachments: [],
    attachmentSummary: "Security documentation",
    assigneeColor: "#8B5CF6", // Hex color
  },
  {
    id: 5,
    name: "API Documentation",
    notes: "Update REST API docs",
    assignee: "David Wilson",
    status: "Todo",
    attachments: [],
    attachmentSummary: "Required field(s)",
    assigneeColor: "#F97316", // Hex color
  },
  {
    id: 6,
    name: "Performance Testing",
    notes: "Load testing for 10k users",
    assignee: "Lisa Brown",
    status: "In Progress",
    attachments: [],
    attachmentSummary: "Test results & reports",
    assigneeColor: "#EC4899", // Hex color
  },
  {
    id: 7,
    name: "Security Audit",
    notes: "Third-party security review",
    assignee: "Robert Taylor",
    status: "Done",
    attachments: [],
    attachmentSummary: "Audit reports & fixes",
    assigneeColor: "#14B8A6", // Hex color
  },
  {
    id: 8,
    name: "Content Management",
    notes: "CMS integration & setup",
    assignee: "Jennifer Lee",
    status: "Todo",
    attachments: [],
    attachmentSummary: "CMS requirements",
    assigneeColor: "#F59E0B", // Hex color
  },
  {
    id: 9,
    name: "Email Templates",
    notes: "Design notification emails",
    assignee: "Mark Anderson",
    status: "In Progress",
    attachments: [],
    attachmentSummary: "HTML templates & assets",
    assigneeColor: "#4F46E5", // Hex color
  },
  {
    id: 10,
    name: "Analytics Setup",
    notes: "Google Analytics 4",
    assignee: "Amanda White",
    status: "Done",
    attachments: [],
    attachmentSummary: "Configuration files",
    assigneeColor: "#6B7280", // Hex color
  },
  {
    id: 11,
    name: "Payment Integration",
    notes: "Stripe & PayPal setup",
    assignee: "Chris Martin",
    status: "Todo",
    attachments: [],
    attachmentSummary: "Required field(s)",
    assigneeColor: "#EF4444", // Hex color
  },
  {
    id: 12,
    name: "Social Media Integration",
    notes: "Facebook & Twitter APIs",
    assignee: "Jessica Garcia",
    status: "In Progress",
    attachments: [],
    attachmentSummary: "API documentation",
    assigneeColor: "#8B5CF6", // Hex color
  },
  {
    id: 13,
    name: "Backup System",
    notes: "Automated daily backups",
    assignee: "Kevin Rodriguez",
    status: "Done",
    attachments: [],
    attachmentSummary: "Backup scripts & logs",
    assigneeColor: "#3B82F6", // Hex color
  },
  {
    id: 14,
    name: "User Onboarding",
    notes: "Tutorial flow",
    assignee: "Michelle Thompson",
    status: "Todo",
    attachments: [],
    attachmentSummary: "User flow diagrams",
    assigneeColor: "#EC4899", // Hex color
  },
  {
    id: 15,
    name: "Search Functionality",
    notes: "Elasticsearch",
    assignee: "Daniel Martinez",
    status: "In Progress",
    attachments: [],
    attachmentSummary: "Search configs & indexes",
    assigneeColor: "#10B981", // Hex color
  },
  {
    id: 16,
    name: "Notification System",
    notes: "Email notifications",
    assignee: "Rachel Clark",
    status: "Todo",
    attachments: [],
    attachmentSummary: "Notification templates",
    assigneeColor: "#F59E0B", // Hex color
  },
  {
    id: 17,
    name: "Data Visualization",
    notes: "Charts widgets",
    assignee: "Steven Lewis",
    status: "In Progress",
    attachments: [],
    attachmentSummary: "Chart components & data",
    assigneeColor: "#4F46E5", // Hex color
  },
  {
    id: 18,
    name: "Internationalization",
    notes: "Multi-language support",
    assignee: "Nicole Walker",
    status: "Todo",
    attachments: [],
    attachmentSummary: "Translation requirements",
    assigneeColor: "#14B8A6", // Hex color
  },
  {
    id: 19,
    name: "Error Handling",
    notes: "Global error management",
    assignee: "Brian Hall",
    status: "Done",
    attachments: [],
    attachmentSummary: "Error handling utilities",
    assigneeColor: "#F97316", // Hex color
  },
  {
    id: 20,
    name: "Code Review Process",
    notes: "Establish review guidelines",
    assignee: "Samantha Young",
    status: "In Progress",
    attachments: [],
    attachmentSummary: "Review templates & guides",
    assigneeColor: "#6B7280", // Hex color
  },
];

export { rowdata };
