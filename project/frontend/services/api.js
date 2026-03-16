/**
 * Frontend API Service Layer
 * Handles all communication with the backend REST APIs
 * Base URL: http://localhost:5000
 */

const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Error handler for API responses
 */
const handleApiError = (error, response) => {
  if (!response.ok) {
    throw new Error(
      `API Error: ${response.status} - ${error?.error || response.statusText}`
    );
  }
  return error;
};

/**
 * Resume Analyzer API
 * Analyzes a resume PDF and extracts skills
 * @param {File} file - PDF file object
 * @returns {Promise<{extracted_skills: string[], recommended_jobs: Array}>}
 */
export const analyzeResume = async (file) => {
  try {
    if (!file) {
      throw new Error('No file provided');
    }

    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/analyze-resume`, {
      method: 'POST',
      body: formData,
      // Don't set Content-Type header - browser will set it with boundary
    });

    const data = await response.json();

    if (!response.ok) {
      handleApiError(data, response);
    }

    return data;
  } catch (error) {
    console.error('Resume analysis error:', error);
    throw error;
  }
};

/**
 * Job Recommendation API
 * Recommends jobs based on skills
 * @param {string[]} skills - Array of skills
 * @returns {Promise<{recommended_jobs: Array}>}
 */
export const recommendJobs = async (skills) => {
  try {
    if (!Array.isArray(skills) || skills.length === 0) {
      throw new Error('Skills array is required');
    }

    const response = await fetch(`${API_BASE_URL}/recommend-jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ skills }),
    });

    const data = await response.json();

    if (!response.ok) {
      handleApiError(data, response);
    }

    return data;
  } catch (error) {
    console.error('Job recommendation error:', error);
    throw error;
  }
};

/**
 * Quiz Generator API
 * Generates quiz questions from resume
 * @returns {Promise<{quiz: Array}>}
 */
export const generateQuiz = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/generate-quiz`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      handleApiError(data, response);
    }

    return data;
  } catch (error) {
    console.error('Quiz generation error:', error);
    throw error;
  }
};

/**
 * ATS Score API
 * Analyzes resume for ATS compatibility
 * @returns {Promise<{ATS_Analysis: Object}>}
 */
export const getATSScore = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/ats-score`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      handleApiError(data, response);
    }

    return data;
  } catch (error) {
    console.error('ATS score error:', error);
    throw error;
  }
};

/**
 * Utility: Check API connectivity
 */
export const checkAPIHealth = async () => {
  try {
    const response = await fetch('http://localhost:5000', {
      method: 'GET',
    });
    return response.ok;
  } catch (error) {
    console.error('API health check failed:', error);
    return false;
  }
};
