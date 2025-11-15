export interface User {
  email: string;
  password: string;
}

export interface Pet {
  id: string;
  name: string;
  category: string;
  birthday: string;
  gender: string;
  photo?: string;
  userId: string;
}

export interface WeightRecord {
  id: string;
  petId: string;
  date: string;
  weight: number;
}

// Local storage helpers
export const getUsers = (): User[] => {
  if (typeof window === 'undefined') return [];
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user: User): void => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
};

export const findUser = (email: string): User | undefined => {
  const users = getUsers();
  return users.find((u) => u.email === email);
};

export const getCurrentUser = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('currentUser');
};

export const setCurrentUser = (email: string): void => {
  localStorage.setItem('currentUser', email);
};

export const clearCurrentUser = (): void => {
  localStorage.removeItem('currentUser');
};

// Pet storage helpers
export const getPets = (): Pet[] => {
  if (typeof window === 'undefined') return [];
  const pets = localStorage.getItem('pets');
  return pets ? JSON.parse(pets) : [];
};

export const savePet = (pet: Pet): void => {
  const pets = getPets();
  pets.push(pet);
  localStorage.setItem('pets', JSON.stringify(pets));
};

export const updatePet = (id: string, updatedPet: Partial<Pet>): void => {
  const pets = getPets();
  const index = pets.findIndex((p) => p.id === id);
  if (index !== -1) {
    pets[index] = { ...pets[index], ...updatedPet };
    localStorage.setItem('pets', JSON.stringify(pets));
  }
};

export const deletePet = (id: string): void => {
  const pets = getPets();
  const filtered = pets.filter((p) => p.id !== id);
  localStorage.setItem('pets', JSON.stringify(filtered));
};

export const getPetsByUser = (userId: string): Pet[] => {
  const pets = getPets();
  return pets.filter((p) => p.userId === userId);
};

export const getPetById = (id: string): Pet | undefined => {
  const pets = getPets();
  return pets.find((p) => p.id === id);
};

// Weight record storage helpers
export const getWeightRecords = (): WeightRecord[] => {
  if (typeof window === 'undefined') return [];
  const records = localStorage.getItem('weightRecords');
  return records ? JSON.parse(records) : [];
};

export const saveWeightRecord = (record: WeightRecord): void => {
  const records = getWeightRecords();
  records.push(record);
  localStorage.setItem('weightRecords', JSON.stringify(records));
};

export const getWeightRecordsByPetId = (petId: string): WeightRecord[] => {
  const records = getWeightRecords();
  return records.filter((r) => r.petId === petId).sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
};
