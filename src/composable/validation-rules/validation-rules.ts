export interface ValidationRules {
  required: (value: string) => ValidationResponse;
  email: (value: string) => ValidationResponse;
}

export type ValidationResponse = string | boolean;
export const useValidationRules = (): ValidationRules => {
  const required = (value: string): ValidationResponse => {
    return (value && value.length > 0) || 'Please type something';
  };

  const email = (value: string): ValidationResponse => {
    const emailPattern =
      /^(?=[a-zA-Z0-9@._%+-]{6,254}$)[a-zA-Z0-9._%+-]{1,64}@(?:[a-zA-Z0-9-]{1,63}\.){1,8}[a-zA-Z]{2,63}$/;
    return emailPattern.test(value) || 'Invalid email';
  };

  return { required, email };
};
