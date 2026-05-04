const userName: string = 'Georgij';
const experienceYears: number = 5;
const isAutomationEngineer: boolean = true;
const value: unknown = 'test111111';
const isActive: boolean = true;

console.log(userName);
console.log(experienceYears);
console.log(isAutomationEngineer);
console.log(isActive);

if (typeof value === 'string') {
  console.log(value.toUpperCase());
}

function calculateSum(firstValue: number, secondValue: number): number {
  return firstValue + secondValue;
}
const calcResult = calculateSum(11, 12);
console.log(calcResult);

function mergeFirstAndLastNames(firstName: string, secondName: string): string {
  return firstName + secondName;
}
const successMergingOfFristAndLastNames = mergeFirstAndLastNames(
  'Kolya',
  'Pupkin',
);
console.log(successMergingOfFristAndLastNames);

function mergeFirstNameAndExperience(
  firstName: string,
  experience: number,
): string {
  return firstName + experience;
}
const successMergingOfFirstNameandExperience = mergeFirstNameAndExperience(
  'Oleg',
  52,
);
console.log(successMergingOfFirstNameandExperience);

const browsers: string[] = ['Chrome', 'Firefox', 'WebKit'];
console.log(browsers);

const wegetables: string[] = ['Yura', 'Misha', 'Artur', 'Nikita'];
console.log(wegetables);

const dateOfBirth: number[] = [1996, 1997, 1998, 1999];
console.log(dateOfBirth);

const tester: { firstName: string; seniority: string; automation: boolean } = {
  firstName: 'Vova',
  seniority: 'Middle',
  automation: true,
};

console.log(tester);

const firstCar: {
  model: string;
  countryOfMade: string;
  yearOfMade: number;
  isSold: boolean;
} = {
  model: 'Toyota',
  countryOfMade: 'Japan',
  yearOfMade: 1998,
  isSold: true,
};
console.log(firstCar);

const city: {
  nameOfCity: string;
  foundationDate: number;
} = {
  nameOfCity: 'Voroneg',
  foundationDate: 1001,
};
console.log(city);

const users: string[] = ['admin1', 'adviser', 'client'];
const newUser = [...users, 'visitor'];
console.log(newUser);
console.log(users.includes('admin1'));
