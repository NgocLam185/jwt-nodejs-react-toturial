import express from "express";
// Sửa lỗi chính tả và dùng import * as
import * as homeController from "../controller/homeController";

const router = express.Router();

const initwebRoutes = (app) => {
  // Tất cả các route đều gọi đến các hàm trong homeController
  router.get("/", homeController.handlehelloWorld);
  router.get("/user", homeController.handleuserPage);
  router.post("/users/create-user", homeController.handleCreateNewUser);
  router.post("/delete-user/:id", homeController.handleDeleteUser); // <-- Gợi ý: Sửa lại route xóa user

  return app.use("/", router);
};

export default initwebRoutes;
