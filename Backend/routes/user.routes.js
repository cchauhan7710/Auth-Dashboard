import express from "express";
import {
  userRegisterController,
  userLoginController,
  userLogoutController,
  getMeController,
  getUserDashboardController,
  createTaskController,
  toggleTaskController,
  deleteTaskController,
  getManagerDashboardController,
  getAdminDashboardController,
  updateUserRoleController,
  deleteUserController,
} from "../controllers/auth.controller.js";
import { protect, authorize } from "../middleware/auth.middleware.js";

const userRoute = express.Router();

userRoute.post("/register", userRegisterController);
userRoute.post("/login", userLoginController);
userRoute.post("/logout", userLogoutController);

userRoute.get("/me", protect, getMeController);
userRoute.get("/user", protect, authorize("user", "manager", "admin"), getUserDashboardController);
userRoute.post("/tasks", protect, createTaskController);
userRoute.patch("/tasks/:id", protect, toggleTaskController);
userRoute.delete("/tasks/:id", protect, deleteTaskController);

userRoute.get("/manager", protect, authorize("manager", "admin"), getManagerDashboardController);

userRoute.get("/admin", protect, authorize("admin"), getAdminDashboardController);
userRoute.patch("/admin/users/:id", protect, authorize("admin"), updateUserRoleController);
userRoute.delete("/admin/users/:id", protect, authorize("admin"), deleteUserController);

export default userRoute;
