export const isValidEmail = (email: string) => /^\S+@\S+\.\S+$/.test(email.trim());

export const passwordChecks = (pw: string) => ({
  length: pw.length >= 8,
  number: /\d/.test(pw),
  symbol: /[^A-Za-z0-9]/.test(pw),
});

export const isStrongPassword = (pw: string) => {
  const c = passwordChecks(pw);
  return c.length && c.number && c.symbol;
};