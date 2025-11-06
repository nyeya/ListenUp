import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const getInitialGreeting = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/greeting`);
    return response.data;
  } catch (error) {
    console.error('Error fetching greeting:', error);
    return { message: "Hello! I'm your mental health companion. How are you feeling today?" };
  }
};

export const getCrisisResources = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/crisis-resources`);
    return response.data;
  } catch (error) {
    console.error('Error fetching crisis resources:', error);
    return {
      hotlines: [
        { name: "National Suicide Prevention Lifeline", number: "988" },
        { name: "Crisis Text Line", number: "Text HOME to 741741" }
      ]
    };
  }
};