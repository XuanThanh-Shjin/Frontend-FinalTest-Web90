import apiClient from './api.js';

export const getTeachers = (page = 1, limit = 10) => {
  return apiClient.get('/teachers', {
    params: {
      page,
      limit,
    },
  });
};

export const createTeacher = (teacherData) => {
  console.log('apiClient', apiClient)
  return apiClient.post('/teachers', teacherData);
};
