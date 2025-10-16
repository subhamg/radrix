// Mock authentication data

export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "developer" | "viewer";
}

export const mockCurrentUser: User = {
  id: "1",
  email: "admin@chainshield.io",
  name: "Admin User",
  role: "admin",
};

// Simple mock auth state - in production, use proper auth library
export const mockLogin = async (email: string, password: string): Promise<User> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Mock validation
  if (email && password.length >= 6) {
    return mockCurrentUser;
  }

  throw new Error("Invalid credentials");
};

export const mockRegister = async (
  email: string,
  password: string,
  name: string
): Promise<User> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    id: Date.now().toString(),
    email,
    name,
    role: "developer",
  };
};
