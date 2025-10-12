import userService from "../service/UserService";

const handlehelloWorld = (req, res) => {
  return res.render("home.ejs");
};
const handleuserPage = async (req, res) => {
  // model => get data from database
  let userList = await userService.getUserList();
  await userService.deleteUser(); // id = 5
  return res.render("user.ejs", { userList });
};
const handleCreateNewUser = async (req, res) => {
  let Email = req.body.Email;
  let Password = req.body.Password;
  let Username = req.body.Username;

  userService.CreateNewUser(Email, Password, Username);

  // check email exist
  return res.redirect("/user");
};

const handleDeleteUser = async (req, res) => {
  console.log(">>> check id: ", req.params.id);

  await userService.deleteUser(req.params.id);

  return res.redirect("/user");
}
module.exports = {
  handlehelloWorld,
  handleuserPage,
  handleCreateNewUser,
  handleDeleteUser,
};
