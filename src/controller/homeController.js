const handlehelloWorld = (req, res) => {
  return res.render("home.ejs");
};
const handleuserPage = (req, res) => {
  // model => get data from database

  return res.render("user.ejs");
};

module.exports = {
  handlehelloWorld,
  handleuserPage,
};
