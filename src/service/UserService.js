import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import bluebird from "bluebird";

const salt = bcrypt.genSaltSync(10);

const hashUserPassword = (userPassword) => {
  let hashPassword = bcrypt.hashSync(userPassword, salt);
  return hashPassword;
};

const CreateNewUser = async (Email, Password, Username) => {
  let hashPass = hashUserPassword(Password);
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "jwt",
    Promise: bluebird,
  });
  try {
const [rows, field] = await connection.execute(
    `INSERT INTO users (Email, Password, Username) VALUES('${Email}', '${hashPass}', '${Username}')`
  );
  } catch (e) {
    console.log(">>> check error: ", e);
  }
};

async function getUserList() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "jwt",
    Promise: bluebird,
  });


  try {
    const [rows, field] = await connection.execute("SELECT * FROM users");
    return rows;
  } catch (e) {
    console.log(">>> check error: ", e);
  }
}

const deleteUser = async (id) => {
   const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "jwt",
    Promise: bluebird,
  });
  try {
    const [rows, field] = await connection.execute(`DELETE FROM users WHERE id='${id}'`);
    return rows;
  } catch (e) {
    console.log(">>> check error: ", e);
  }
};


module.exports = {
  CreateNewUser,
  getUserList,
  deleteUser,
};
