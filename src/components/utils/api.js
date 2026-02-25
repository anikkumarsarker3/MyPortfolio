const RAW_API_BASE = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'
).replace(/\/$/, '');

export const API_BASE = RAW_API_BASE.replace(/\/api(?:\/admin)?$/, '');
export const SOCKET_URL = (import.meta.env.VITE_SOCKET_URL || API_BASE).replace(
  /\/$/,
  ''
);

const API_BASE_URL = `${API_BASE}/api/admin`;

const requestJson = async (url, options = {}, fallbackMessage = 'Request failed') => {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data?.message || `${fallbackMessage}: ${response.status}`;
    throw new Error(`${message} [${url}]`);
  }

  return data;
};

export const adminApi = {
  fetchStats: async (token) => {
    return requestJson(
      `${API_BASE_URL}/stats`,
      { headers: { 'admin-token': token } },
      'Failed to fetch stats'
    );
  },

  fetchConversations: async (token) => {
    const data = await requestJson(
      `${API_BASE_URL}/conversations`,
      { headers: { 'admin-token': token } },
      'Failed to fetch conversations'
    );
    return data.result || data;
  },

  fetchConversation: async (token, conversationId) => {
    const data = await requestJson(
      `${API_BASE_URL}/conversations/${conversationId}`,
      { headers: { 'admin-token': token } },
      'Failed to fetch conversation'
    );
    return data.result || data;
  },

  markConversationAsRead: async (token, conversationId) => {
    return requestJson(
      `${API_BASE_URL}/conversations/${conversationId}/mark-read`,
      {
        method: 'PUT',
        headers: {
          'admin-token': token,
          'Content-Type': 'application/json',
        },
      },
      'Failed to mark conversation as read'
    );
  },

  sendReply: async (token, conversationId, message) => {
    return requestJson(
      `${API_BASE_URL}/send-reply`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'admin-token': token,
        },
        body: JSON.stringify({ conversationId, message }),
      },
      'Failed to send reply'
    );
  },

  fetchProjects: async (token) => {
    const data = await requestJson(
      `${API_BASE_URL}/projects`,
      { headers: { 'admin-token': token } },
      'Failed to fetch projects'
    );
    return data.result || data;
  },

  createProject: async (token, projectData) => {
    return requestJson(
      `${API_BASE_URL}/projects`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'admin-token': token,
        },
        body: JSON.stringify(projectData),
      },
      'Failed to create project'
    );
  },

  updateProject: async (token, projectId, projectData) => {
    return requestJson(
      `${API_BASE_URL}/projects/${projectId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'admin-token': token,
        },
        body: JSON.stringify(projectData),
      },
      'Failed to update project'
    );
  },

  deleteProject: async (token, projectId) => {
    return requestJson(
      `${API_BASE_URL}/projects/${projectId}`,
      {
        method: 'DELETE',
        headers: {
          'admin-token': token,
          'Content-Type': 'application/json',
        },
      },
      'Failed to delete project'
    );
  },

  fetchExperiences: async (token) => {
    const data = await requestJson(
      `${API_BASE_URL}/experiences`,
      { headers: { 'admin-token': token } },
      'Failed to fetch experiences'
    );
    return data.result || data;
  },

  createExperience: async (token, experienceData) => {
    return requestJson(
      `${API_BASE_URL}/experiences`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'admin-token': token,
        },
        body: JSON.stringify(experienceData),
      },
      'Failed to create experience'
    );
  },

  updateExperience: async (token, experienceId, experienceData) => {
    return requestJson(
      `${API_BASE_URL}/experiences/${experienceId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'admin-token': token,
        },
        body: JSON.stringify(experienceData),
      },
      'Failed to update experience'
    );
  },

  deleteExperience: async (token, experienceId) => {
    return requestJson(
      `${API_BASE_URL}/experiences/${experienceId}`,
      {
        method: 'DELETE',
        headers: {
          'admin-token': token,
          'Content-Type': 'application/json',
        },
      },
      'Failed to delete experience'
    );
  },

  fetchAchievements: async (token) => {
    const data = await requestJson(
      `${API_BASE_URL}/achievements`,
      { headers: { 'admin-token': token } },
      'Failed to fetch achievements'
    );
    return data.result || data;
  },

  createAchievement: async (token, achievementData) => {
    return requestJson(
      `${API_BASE_URL}/achievements`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'admin-token': token,
        },
        body: JSON.stringify(achievementData),
      },
      'Failed to create achievement'
    );
  },

  updateAchievement: async (token, achievementId, achievementData) => {
    return requestJson(
      `${API_BASE_URL}/achievements/${achievementId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'admin-token': token,
        },
        body: JSON.stringify(achievementData),
      },
      'Failed to update achievement'
    );
  },

  deleteAchievement: async (token, achievementId) => {
    return requestJson(
      `${API_BASE_URL}/achievements/${achievementId}`,
      {
        method: 'DELETE',
        headers: {
          'admin-token': token,
          'Content-Type': 'application/json',
        },
      },
      'Failed to delete achievement'
    );
  },
};

export const uploadToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', 'react_unsigned');

  const response = await fetch(
    'https://api.cloudinary.com/v1_1/dohhfubsa/image/upload',
    {
      method: 'POST',
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status}`);
  }

  const data = await response.json();
  return data.secure_url;
};
