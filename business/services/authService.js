const questionRepository = require('../../data/repositories/questionRepository');

async function loginUser({ name, password, role }) {
  if (!name || !password) {
    const error = new Error('Nama dan password wajib diisi!');
    error.statusCode = 400;
    throw error;
  }

  if (role === 'teacher' && password !== 'admin123') {
    const error = new Error('Password salah!');
    error.statusCode = 401;
    throw error;
  }

  const cleanName = name.trim();

  if (role === 'teacher') {
    await questionRepository.saveTeacherName(cleanName);
  } else {
    await questionRepository.initStudentRanking(cleanName);
  }

  return { name: cleanName, role };
}

module.exports = { loginUser };