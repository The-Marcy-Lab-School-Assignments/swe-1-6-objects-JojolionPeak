const coolGreeting = (person) => {
  if (person.isCool === true) {
    return `What is UP ${person.name.toUpperCase()}? How you been doin'?`
  } else {
    return `Greetings ${person.name}, how have you been lately?`
  };
};

const haveBirthday = (person) => {
  person.age += 1
};

const becomeSecretAgent = (person, spyHandle) => {
  delete person.name
  person.spyHandle = spyHandle
};

const carMaker = (name, maker, year) => {
  const car = {};
  car.name = name;
  car.maker = maker;
  car['year'] = year;
  car.needsOilChange = false;
  return car
};


const weAreNotFriends = (person) => {
  return person.friends.pop()
};

const listHobbies = (person) => {
  const arr = person.hobbies;
  for (let i = 0; i < arr.length; i++) {
    console.log(`${person.name} likes ${arr[i]}.`)
  };
};

const getNextOpponent = (team) => {
  let newMatch = team.matches;
  if (newMatch[0]) {
    return newMatch[0].teamName
  } else {
    return null;
  }
};

const listAllKeys = (obj) => {
  return Object.keys(obj)
};

const listAllValues = (obj) => {
  return Object.values(obj)
};

const convertToMatrix = (arr) => {
  const keys = []
  keys.push(Object.keys(arr));
  return keys
};

module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
