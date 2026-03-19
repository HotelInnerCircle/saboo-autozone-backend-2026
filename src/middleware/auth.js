const jwt = require("jsonwebtoken")
const dotenv = require('dotenv'); // Import dotenv
dotenv.config(); 


const authentication = async function (req, res, next) {
    try {
      let token = req.headers['authorization'];
      if (!token) {
        return res.status(401).send({ message: 'Token required' });
      }
      let splitToken = token.split(' ');
      // decoding token
      jwt.verify(splitToken[1], process.env.Secret, (err, decoded) => {
        if (!err) {
          req.decoded = decoded;
          next();
        } else {
          return res.status(401).send({ status: false, message: err.message });
        }
      });
    } catch (err) {
      res.status(500).send({ status: false, message: err.message });
    }
  };
  
  module.exports= {authentication}