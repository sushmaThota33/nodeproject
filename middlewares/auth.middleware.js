const jwt = require('jsonwebtoken');

function auth(req, res, next){
    const authHeader = req.headers['authoriation']
    if(authHeader){
        const token = authHeader.split(' ')[1]
        const decoded = jwt.verify(token, 'myfirstapplication')
        req.user = decoded
        next()
    }else{
        res.status(401).json({message: 'Unauthorized'})
    }
}

module.exports = auth;
