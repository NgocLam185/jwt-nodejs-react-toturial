import userService from "../service/UserService";

const handlehelloWorld = (req, res) => {
  return res.render("home.ejs");
};
const handleuserPage = async (req, res) => {
  // model => get data from database
  let userList = await userService.getUserList();
  return res.render("user.ejs",{ userList });
};
const handleCreateNewUser = async (req, res) => {
  let Email = req.body.Email;
  let Password = req.body.Password;
  let Username = req.body.Username;

  //   userService.CreateNewUser(Email, Password, Username);

  // check email exist
  return res.send("Create new user successfully!", req.body);
};
module.exports = {
  handlehelloWorld,
  handleuserPage,
  handleCreateNewUser,
};
