/**
 * Event Service
 * Calls backend API endpoints to fetch events.
 */
import api from '../utils/axiosConfig';

export const eventService = {
  // Get all events
  getAllEvents: async () => {
    const response = await api.get('/events');
    return response.data;
  },
  
  // Create an event
  createEvent: async (eventData) => {
    const response = await api.post('/events', eventData);
    return response.data;
  },
  
  // Update an event
  updateEvent: async (id, eventData) => {
    const response = await api.put(`/events/${id}`, eventData);
    return response.data;
  },
  
  // Delete an event
  deleteEvent: async (id) => {
    const response = await api.delete(`/events/${id}`);
    return response.data;
  }
};
