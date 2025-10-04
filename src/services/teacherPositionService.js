import apiClient from './api.js';

export const getTeacherPositions = () => {
  return apiClient.get('/teacher-positions');
};

export const createTeacherPosition = (positionData) => {
  console.log('apIClient', apiClient)
  return apiClient.post('/teacher-positions', positionData);
};
