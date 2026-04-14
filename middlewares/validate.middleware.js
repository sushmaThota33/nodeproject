function validateMiddleware(res, req, next) {
  const { name, email } = req.body;
  if (name && email) {
    next();
  }else{
    res.status(400).json({message: 'Bad Request: name and email are required'}) 
  }
}

module.exports = validateMiddleware;
