const printUserData = (name: string, surename: string, age?: number): void => {
  console.log(`Name: ${name}, Surname: ${surename}, Age: ${age}`);
};

printUserData('Alex', 'Smith');

printUserData('John', 'Doe', 30);

const launchBrowser = (browser = 'Chrome'): void => {
  console.log(`Launching ${browser} browser...`);
};

launchBrowser();
launchBrowser('Firefox');

let status: string | number;
status = 'active';
console.log(status);
status = 200;
console.log(status);

const responceText: unknown = 'Success';
if (typeof responceText === 'string') {
  console.log(responceText.toUpperCase());
}

const apiUser = {
  id: 1,
  email: 'test@test.com',
  role: 'admin',
};

const { id, email, role } = apiUser;
console.log(id);
console.log(email);
console.log(role);

``;
