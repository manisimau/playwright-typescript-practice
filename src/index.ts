const username: string = 'Alex';
const age: number = 27;
const isQA: boolean = true;
//const value: unknown = 'test111111';
//const isActive: boolean = true;

console.log(username);
console.log(age);
console.log(isQA);
console.log(isActive);

if (value === 'string') {
  console.log(value.toUpperCase());
}

function getFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`;
}

const result = getFullName('John', 'Doe');

console.log(result);

const users: string[] = ['Alex', 'John', 'Mike'];

console.log(users);

const user: {
  name: string;
  age: number;
} = {
  name: 'Felix',
  age: 227,
};

console.log(user);
