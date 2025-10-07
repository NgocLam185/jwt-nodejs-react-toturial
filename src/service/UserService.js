import mysql from "mysql2";
import bcrypt from "bcryptjs";

const salt = bcrypt.genSaltSync(10);

// Create the connection to database
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "jwt",
});

const hashUserPassword = (userPassword) => {
  let hashPassword = bcrypt.hashSync(userPassword, salt);
  return hashPassword;
};

const CreateNewUser = (Email, Password, Username) => {
  let hashPass = hashUserPassword(Password);

  connection.query(
    `INSERT INTO users (Email, Password, Username) VALUES('${Email}', '${hashPass}', '${Username}')`,
    function (err, results, fields) {
      if (err) {
        console.log(err);
      }
    }
  );
};

const getUserList = () => {
    let users = [];
  connection.query(
    `SELECT * FROM users`,
    function (err, results, fields) {
      if (err) {
        console.log(err);
      }
      console.log(">>> check result: ", results);
    }
  );
};

module.exports = {
  CreateNewUser,
  getUserList,
};
