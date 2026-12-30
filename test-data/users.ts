export interface User {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
}

export function createUser(): User {
  const uniqueId = Date.now();

  return {
    firstName: 'Anna',
    lastName: `Tester${uniqueId}`,
    street: '1 Main Street',
    city: 'Springfield',
    state: 'CA',
    zipCode: '90001',
    phone: '5550100',
    ssn: '000000000',
    username: `user${uniqueId}`,
    password: 'Test1234',
  };
}
