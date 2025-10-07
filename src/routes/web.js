import express from "express";
import homeContrller from "../controller/homeController";

const router = express.Router();

const handlehelloWorld = (req, res) => {
  return res.send("Hello World");
};

const initwebRoutes = (app) => {
  router.get("/", homeContrller.handlehelloWorld);
  router.get("/user", homeContrller.handleuserPage);
  router.post("/users/create-user", homeContrller.handleCreateNewUser);

  return app.use("/", router);
};

export default initwebRoutes;
