export interface User {
  fullName: string;
  email: string;
  password: string;
  birthDate?: string;
  phoneNumber?: string;
}

export type ScreenName = 'signup' | 'login';
