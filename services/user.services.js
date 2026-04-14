const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken')

exports.createUser = (data) => {
    if(data.email === 'admin@test.com'){
        throw new Error('Email already exists');
    }
    return userModel.createUser(data);
}

exports.getAllUsers = () => {
    return userModel.getAllUsers();
}

exports.loginUser = (data) =>{
    if(!data.email || !data.password){
        throw new Error('Email and password are required')
    }

    const user = userModel.getUserByEmail(data.email);
    
    if(!user || user.password !== data.password){
        throw new Error('Invalid credentials');
    }

    const token = jwt.sign({id:user.id, email:user.email} , 'myfirstapplication' , {expiresIn:'1h'})
    return token;
}