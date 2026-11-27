export const validateName = (name) => typeof name === 'string' && name.length >= 20 && name.length <= 60;
export const validateAddress = (address) => typeof address === 'string' && address.length <= 400;
export const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const validatePassword = (password) => typeof password === 'string' && password.length >= 8 && password.length <= 16 && /[A-Z]/.test(password) && /[^A-Za-z0-9]/.test(password);
