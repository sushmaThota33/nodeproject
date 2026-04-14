let users = [
  {
    id: "1",
    name: "Test User",
    email: "test@test.com",
    password: "1234",
  },
];

module.exports = {
  createUser: (data) => {
    const user = {
      id: Date.now().toString(),
      ...data,
    };
    users.push(user);
    return user;
  },
  getAllUsers: () => {
    return users;
  },
  getUserById: (id) => {
    return users.find((user) => user.id === id);
  },
  getUserByEmail:(email) =>{
    return users.find((user) => user.email ===  email)
  }
};
