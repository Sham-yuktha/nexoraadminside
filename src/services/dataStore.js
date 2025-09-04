// Centralized simple data store backed by localStorage

const DS_KEY = 'smart_attendance_store_v1';

const initialData = {
  teachers: [],
  students: [],
  schedules: [],
};

const readStore = () => {
  try {
    const raw = localStorage.getItem(DS_KEY);
    if (!raw) {
      localStorage.setItem(DS_KEY, JSON.stringify(initialData));
      return { ...initialData };
    }
    const parsed = JSON.parse(raw);
    return { ...initialData, ...parsed };
  } catch (e) {
    console.error('Failed to read store, resetting:', e);
    localStorage.setItem(DS_KEY, JSON.stringify(initialData));
    return { ...initialData };
  }
};

const writeStore = (data) => {
  try {
    localStorage.setItem(DS_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to write store:', e);
  }
};

export const getTeachers = () => readStore().teachers;
export const addTeacher = (teacher) => {
  const store = readStore();
  const newId = store.teachers.length > 0 ? Math.max(...store.teachers.map(t => t.id || 0)) + 1 : 1;
  const toSave = { id: newId, ...teacher };
  store.teachers.push(toSave);
  writeStore(store);
  return toSave;
};
export const updateTeacher = (id, update) => {
  const store = readStore();
  store.teachers = store.teachers.map(t => t.id === id ? { ...t, ...update } : t);
  writeStore(store);
  return store.teachers.find(t => t.id === id) || null;
};
export const deleteTeacher = (id) => {
  const store = readStore();
  store.teachers = store.teachers.filter(t => t.id !== id);
  writeStore(store);
};

export const getStudents = () => readStore().students;
export const addStudent = (student) => {
  const store = readStore();
  const newId = store.students.length > 0 ? Math.max(...store.students.map(s => s.id || 0)) + 1 : 1;
  const toSave = { id: newId, ...student };
  store.students.push(toSave);
  writeStore(store);
  return toSave;
};
export const deleteStudent = (id) => {
  const store = readStore();
  store.students = store.students.filter(s => s.id !== id);
  writeStore(store);
};

export const getSchedules = () => readStore().schedules;
export const addSchedule = (schedule) => {
  const store = readStore();
  const newId = store.schedules.length > 0 ? Math.max(...store.schedules.map(s => s.id || 0)) + 1 : 1;
  const toSave = { id: newId, ...schedule };
  store.schedules.push(toSave);
  writeStore(store);
  return toSave;
};
export const deleteSchedule = (id) => {
  const store = readStore();
  store.schedules = store.schedules.filter(s => s.id !== id);
  writeStore(store);
};

export const resetStore = () => writeStore({ ...initialData });


