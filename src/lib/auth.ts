// Simple local storage authentication simulation
export interface User {
  id: string;
  name: string;
  email: string;
}

export const authService = {
  login: (email: string, password: string): User | null => {
    const users = JSON.parse(localStorage.getItem('expense-tracker-users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      localStorage.setItem('expense-tracker-current-user', JSON.stringify(userWithoutPassword));
      return userWithoutPassword;
    }
    return null;
  },

  signup: (name: string, email: string, password: string): User | null => {
    const users = JSON.parse(localStorage.getItem('expense-tracker-users') || '[]');
    
    // Check if user already exists
    if (users.some((u: any) => u.email === email)) {
      return null;
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password
    };

    users.push(newUser);
    localStorage.setItem('expense-tracker-users', JSON.stringify(users));
    
    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem('expense-tracker-current-user', JSON.stringify(userWithoutPassword));
    return userWithoutPassword;
  },

  logout: () => {
    localStorage.removeItem('expense-tracker-current-user');
  },

  getCurrentUser: (): User | null => {
    const user = localStorage.getItem('expense-tracker-current-user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('expense-tracker-current-user');
  }
};