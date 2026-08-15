const User = require("../models/user");

exports.getLogin = (req, res, next) => {
  res.render("auth/login", {
    path: "/login",
    pageTitle: "Login",
    isAuthenticated: false,
  });
};

exports.postLogin = (req, res, next) => {
  req.session.isLoggedIn = true;
  User.findById("6a7e125319b9394e9965f9f4")
    .then((user) => {
      req.session.user = user;
      res.redirect("/");
    })
    .catch((err) => console.log(err));
};

exports.postLogOut = (req, res, next) => {
  res.session.destroy((err) => {
    console.log(err);
    res.redirect("/");
  });
};
