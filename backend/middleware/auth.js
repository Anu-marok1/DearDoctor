const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const authHeader = req.header('Authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authorization denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'deardoctor_super_secret_key_12345');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Authorization token is invalid or expired.' });
  }
};
