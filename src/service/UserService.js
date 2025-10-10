import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import bluebird from "bluebird";



const salt = bcrypt.genSaltSync(10);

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

const getUserList = async () => {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "jwt",
    Promise: bluebird,
  });

  let users = [];
  // connection.query(`SELECT * FROM users`, function (err, results, fields) {
  //   if (err) {
  //     console.log(err);
  //     return users;
  //   }

  //   users = results;
  //   console.log(">>> Run get user list: ", users);
  //   return users;
  // });
  try {
    const [rows, field] = await connection.execute("SELECT * FROM users");
    return rows;
  } catch (e) {
    console.log(">>> check error: ", e);
  }

};

module.exports = {
  CreateNewUser,
  getUserList,
};
