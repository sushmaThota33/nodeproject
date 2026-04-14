const userService = require("../services/user.services");

exports.createUser = async (req, res) => {
  const user = await userService.createUser(req.body);

  res.status(201).json({
    data: user,
    message: "User created successfully",
  });
}

exports.getAllUser = async (req, res) =>{
    const users = await userService.getAllUsers();
    res.json({
        data: users,
        message: "Users fetched successfully"
    })
}

exports.loginUser = async (req, res) =>{
    const token = await userService.loginUser(req.body);

    res.json({
        data: token,
        message: "User logged in successfully"
    })
};