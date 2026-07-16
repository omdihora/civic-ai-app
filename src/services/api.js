/* ============================================
   CivicAI - API Service Layer
   Mock API with realistic responses
   ============================================ */

import { MOCK_COMPLAINTS, MOCK_USERS, MOCK_NOTIFICATIONS, DEPARTMENTS } from './mockData';

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const api = {
  // Auth
  async login(email, password) {
    await delay(800);
    let user = null;
    if (email.includes('admin')) user = MOCK_USERS.admin;
    else if (email.includes('officer')) user = MOCK_USERS.officer;
    else user = MOCK_USERS.citizen;
    
    return {
      success: true,
      user,
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock-jwt-token',
      refreshToken: 'mock-refresh-token-' + Date.now(),
    };
  },

  async register(data) {
    await delay(1000);
    return {
      success: true,
      message: 'Registration successful. Please verify your email.',
      user: { id: 'usr_new_' + Date.now(), ...data, role: data.role || 'citizen' },
    };
  },

  async forgotPassword(email) {
    await delay(600);
    return { success: true, message: 'Password reset link sent to your email' };
  },

  // Complaints
  async getComplaints(filters = {}) {
    await delay(400);
    let complaints = [...MOCK_COMPLAINTS];
    if (filters.status) complaints = complaints.filter(c => c.status === filters.status);
    if (filters.category) complaints = complaints.filter(c => c.category === filters.category);
    if (filters.severity) complaints = complaints.filter(c => c.severity === filters.severity);
    return { success: true, data: complaints, total: complaints.length };
  },

  async getComplaint(id) {
    await delay(300);
    const complaint = MOCK_COMPLAINTS.find(c => c.id.toLowerCase() === id.toLowerCase());
    return complaint ? { success: true, data: complaint } : { success: false, error: 'Complaint not found' };
  },

  async submitComplaint(data) {
    await delay(1200);
    const newId = `CMP-${new Date().getFullYear()}-${String(MOCK_COMPLAINTS.length + 1).padStart(3, '0')}`;
    const newComplaint = {
      id: newId,
      title: data.title || (data.description ? (data.description.split('.')[0] || 'Civic Issue') : 'Civic Issue'),
      description: data.description || '',
      category: data.category || 'pothole',
      severity: data.severity || 'medium',
      status: 'submitted',
      department: data.department || 'Roads & Infrastructure',
      location: data.location || { lat: 12.9716, lng: 77.5946, address: 'Detected Location' },
      citizenId: 'usr_001',
      citizenName: 'Arjun Mehta',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      aiConfidence: data.aiConfidence || 92,
      timeline: [
        { stage: 'submitted', date: new Date().toISOString(), note: 'Complaint submitted by citizen' },
        { stage: 'ai_verified', date: new Date().toISOString(), note: `AI classified category as ${data.category || 'pothole'} with 92% confidence` }
      ]
    };
    MOCK_COMPLAINTS.push(newComplaint);
    return {
      success: true,
      data: newComplaint,
      message: 'Complaint submitted successfully',
    };
  },

  async updateComplaintStatus(id, status, note) {
    await delay(500);
    const index = MOCK_COMPLAINTS.findIndex(c => c.id.toLowerCase() === id.toLowerCase());
    if (index !== -1) {
      MOCK_COMPLAINTS[index].status = status;
      MOCK_COMPLAINTS[index].updatedAt = new Date().toISOString();
      if (!MOCK_COMPLAINTS[index].timeline) {
        MOCK_COMPLAINTS[index].timeline = [];
      }
      MOCK_COMPLAINTS[index].timeline.push({
        stage: status,
        date: new Date().toISOString(),
        note: note || `Status updated to ${status}`
      });
    }
    return { success: true, message: `Complaint ${id} updated to ${status}` };
  },

  // Users
  async getUsers() {
    await delay(400);
    return { success: true, data: Object.values(MOCK_USERS) };
  },

  async updateProfile(data) {
    await delay(600);
    return { success: true, message: 'Profile updated successfully', user: data };
  },

  // Departments
  async getDepartments() {
    await delay(300);
    return { success: true, data: DEPARTMENTS };
  },

  // Notifications
  async getNotifications() {
    await delay(200);
    return { success: true, data: MOCK_NOTIFICATIONS };
  },

  async markNotificationRead(id) {
    await delay(200);
    return { success: true };
  },

  // Analytics
  async getAnalytics() {
    await delay(500);
    return {
      success: true,
      data: {
        totalComplaints: 5085,
        resolvedComplaints: 4521,
        activeComplaints: 564,
        avgResolutionDays: 3.2,
        citizenSatisfaction: 94,
        aiAccuracy: 96,
        departments: DEPARTMENTS.length,
        registeredCitizens: 12450,
      },
    };
  },
};

export default api;
