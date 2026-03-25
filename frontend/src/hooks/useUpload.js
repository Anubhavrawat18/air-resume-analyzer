import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const analyzeResume = async (file, jobDescription) => {
  const formData = new FormData();
  formData.append('resume', file);
  if (jobDescription) {
    formData.append('jobDescription', jobDescription);
  }

  try {
    const response = await axios.post(`${API_BASE_URL}/analyze`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    const msg = error.response?.data?.error || error.message;
    throw new Error(msg);
  }
};

export const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/history`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.error || error.message;
      throw new Error(msg);
    }
}
