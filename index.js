const employees = [
  {
    id: 1,
    name: 'Oliver James',
    age: 29,
    department: 'Development',
    isActive: true,
    projects: ['Website', 'Mobile App', 'API'],
    salary: 3500,
    skills: ['JavaScript', 'React', 'Node.js'],
    hobbies: ['football', 'reading'],
    worksRemotely: true,
    experience: 5,
  },
  {
    id: 2,
    name: 'Emma Wilson',
    age: 25,
    department: 'Design',
    isActive: true,
    projects: ['Mobile App', 'Brand Identity'],
    salary: 2800,
    skills: ['Figma', 'Photoshop'],
    hobbies: ['painting', 'photography', 'traveling'],
    worksRemotely: false,
    experience: 3,
  },
  {
    id: 3,
    name: 'Noah Brown',
    age: 34,
    department: 'Development',
    isActive: false,
    projects: ['API', 'CRM System', 'Website'],
    salary: 4200,
    skills: ['Python', 'SQL', 'Docker'],
    hobbies: ['gaming', 'chess'],
    worksRemotely: true,
    experience: 9,
  },
  {
    id: 4,
    name: 'Ava Taylor',
    age: 27,
    department: 'Marketing',
    isActive: true,
    projects: ['Brand Identity', 'Social Media'],
    salary: 3100,
    skills: ['SEO', 'Google Ads'],
    hobbies: ['reading', 'yoga'],
    worksRemotely: true,
    experience: 4,
  },
  {
    id: 5,
    name: 'Liam Martin',
    age: 31,
    department: 'Finance',
    isActive: true,
    projects: ['Budget Planning', 'CRM System'],
    salary: 3900,
    skills: ['Excel', 'Accounting'],
    hobbies: ['cycling', 'football'],
    worksRemotely: false,
    experience: 7,
  },
  {
    id: 6,
    name: 'Sophia White',
    age: 24,
    department: 'Design',
    isActive: false,
    projects: ['Website', 'Mobile App'],
    salary: 2500,
    skills: ['Figma', 'Illustrator'],
    hobbies: ['photography', 'drawing', 'reading'],
    worksRemotely: true,
    experience: 2,
  },
  {
    id: 7,
    name: 'Lucas Anderson',
    age: 28,
    department: 'Marketing',
    isActive: true,
    projects: ['Social Media', 'Email Campaign'],
    salary: 3300,
    skills: ['SEO', 'Analytics'],
    hobbies: ['gaming', 'traveling'],
    worksRemotely: false,
    experience: 5,
  },
  {
    id: 8,
    name: 'Mia Thompson',
    age: 32,
    department: 'Development',
    isActive: true,
    projects: ['API', 'CRM System'],
    salary: 4500,
    skills: ['JavaScript', 'TypeScript', 'React'],
    hobbies: ['yoga', 'reading', 'cycling'],
    worksRemotely: true,
    experience: 8,
  },
];

// 1
console.log(employees.every(({ age }) => age > 20));

console.log(employees.some(({ salary }) => salary > 4000));

console.log(employees.every(({ skills }) => skills.length > 0));

console.log(
  employees.some(({ isActive, experience }) => !isActive && experience > 5)
);

// 2
const allSkills = employees.flatMap(({ skills }) => skills);
console.log(allSkills);

const allProjects = employees.flatMap(({ projects }) => projects);
console.log(allProjects);

const allHobbies = employees.flatMap(({ hobbies }) => hobbies);
console.log(allHobbies);

const uniqueHobbies = allHobbies.filter(
  (hobby, idx, arr) => arr.indexOf(hobby) === idx
);
console.log(uniqueHobbies);

const employeeSkillsSummary = employees.map(
  ({ name, skills }) => `${name}, ${skills.join(', ')}`
);
console.log(employeeSkillsSummary);

const nestedSkills = employees.map(({ skills }) => skills);
const flatSkills = nestedSkills.flat();
console.log(flatSkills);

// 3
const highSalaryIndex = employees.findIndex(employee => employee.salary > 3500);
console.log(highSalaryIndex);

const firstInactiveIndex = employees.findIndex(employee => !employee.isActive);
console.log(firstInactiveIndex);

const firstDesignerIndex = employees.findIndex(
  employee => employee.department === 'Design'
);
console.log(firstDesignerIndex);

// 4
const employeesByAge = employees.toSorted(
  ({ age: ageA }, { age: ageB }) => ageA - ageB
);
console.log(employeesByAge);

const employeesBySalary = employees.toSorted(
  ({ salary: salaryA }, { salary: salaryB }) => salaryB - salaryA
);
console.log(employeesBySalary);

const employeesByName = employees.toSorted(({ name: nameA }, { name: nameB }) =>
  nameA.localeCompare(nameB)
);
console.log(employeesByName);

const employeesByExperience = employees.toSorted(
  ({ experience: experienceA }, { experience: experienceB }) =>
    experienceA - experienceB
);
console.log(employeesByExperience);

// 5
const employeesSalarySum = employees.reduce(
  (acc, { salary }) => acc + salary,
  0
);
console.log(employeesSalarySum);

const activeEmployeeNames = employees.reduce((acc, { isActive, name }) => {
  if (isActive) {
    acc.push(name);
  }

  return acc;
}, []);
console.log(activeEmployeeNames);

const activeEmployeesSalarySum = employees.reduce(
  (acc, { isActive, salary }) => (isActive ? acc + salary : acc),
  0
);
console.log(activeEmployeesSalarySum);

const employeesByWorkplace = employees.reduce(
  (acc, { worksRemotely, name }) => {
    acc[worksRemotely ? 'remote' : 'office'].push(name);

    return acc;
  },
  { remote: [], office: [] }
);
console.log(employeesByWorkplace);

const employeesByDepartment = employees.reduce((acc, { department, name }) => {
  if (!acc[department]) {
    acc[department] = [];
  }

  acc[department].push(name);

  return acc;
}, {});
console.log(employeesByDepartment);

const employeesCountByDepartment = employees.reduce((acc, { department }) => {
  if (!acc[department]) {
    acc[department] = 0;
  }

  acc[department]++;

  return acc;
}, {});
console.log(employeesCountByDepartment);

// 6
const inactiveExperiencedNames = employees
  .filter(({ isActive, experience }) => !isActive && experience > 3)
  .map(item => item.name)
  .sort((a, b) => a.localeCompare(b));
console.log(inactiveExperiencedNames);

const developmentDepartmentEmployees = employees
  .filter(
    ({ department, experience }) =>
      department === 'Development' && experience >= 5
  )
  .map(item => item.name)
  .sort((a, b) => a.localeCompare(b));
console.log(developmentDepartmentEmployees);

const developmentDepartmentSkills = employees
  .filter(item => item.department === 'Development')
  .flatMap(item => item.skills);
console.log(developmentDepartmentSkills);

const uniqueProjects = employees
  .filter(item => item.isActive)
  .flatMap(item => item.projects)
  .filter((item, idx, arr) => arr.indexOf(item) === idx);
console.log(uniqueProjects);
