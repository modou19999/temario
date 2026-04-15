let users = [{ id: 1, name: 'Modou' }];

// GET
const getUsers = (req, res) => {
  res.json(users);
};

// POST
const createUser = (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  };
  users.push(newUser);
  res.status(201).json(newUser);
};

// PUT
const updateUser = (req, res) => {
  const id = parseInt(req.params.id);

  users = users.map((user) =>
    user.id === id ? { ...user, name: req.body.name } : user,
  );

  res.json({ message: 'Usuario actualizado' });
};

// DELETE
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);

  users = users.filter((user) => user.id !== id);

  res.json({ message: 'Usuario eliminado' });
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
};
