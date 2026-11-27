import jwt from "jsonwebtoken";
import userModel from "../model/user.model.js";
import taskModel from "../model/task.model.js";

export async function userRegisterController(req, res) {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const user = await userModel.create({
      name,
      email,
      password,
      role: ["user", "manager", "admin"].includes(role) ? role : "user",
    });

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    );

    res.status(201).json({
      message: "Registered successfully",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token,
    });
  } catch (err) {
    res.status(400).json({ message: err.message || "Registration failed" });
  }
}

export async function userLoginController(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await userModel.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    );

    res.json({
      message: "Login successful",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token,
    });
  } catch {
    res.status(500).json({ message: "Login failed" });
  }
}

export function userLogoutController(req, res) {
  res.json({ message: "Logged out successfully" });
}

export function getMeController(req, res) {
  const { _id, name, email, role } = req.user;
  res.json({ user: { id: _id, name, email, role } });
}

// User dashboard & tasks
export async function getUserDashboardController(req, res) {
  const tasks = await taskModel.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ tasks });
}

export async function createTaskController(req, res) {
  const { title } = req.body;
  if (!title?.trim()) {
    return res.status(400).json({ message: "Task title is required" });
  }

  const task = await taskModel.create({
    title: title.trim(),
    user: req.user._id,
  });

  res.status(201).json({ task });
}

export async function toggleTaskController(req, res) {
  const task = await taskModel.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.status = task.status === "done" ? "pending" : "done";
  await task.save();
  res.json({ task });
}

export async function deleteTaskController(req, res) {
  const task = await taskModel.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json({ message: "Task deleted" });
}

// Manager dashboard
export async function getManagerDashboardController(req, res) {
  const members = await userModel
    .find({ role: "user" })
    .select("name email createdAt")
    .sort({ createdAt: -1 });

  const tasks = await taskModel
    .find()
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .limit(20);

  const pendingTasks = tasks.filter((t) => t.status === "pending").length;

  res.json({
    stats: {
      teamMembers: members.length,
      totalTasks: tasks.length,
      pendingTasks,
    },
    members,
    tasks,
  });
}

// Admin dashboard & user management
export async function getAdminDashboardController(req, res) {
  const users = await userModel
    .find()
    .select("name email role createdAt")
    .sort({ createdAt: -1 });

  const totalUsers = users.length;
  const totalManagers = users.filter((u) => u.role === "manager").length;
  const totalAdmins = users.filter((u) => u.role === "admin").length;

  res.json({
    stats: { totalUsers, totalManagers, totalAdmins },
    users,
  });
}

export async function updateUserRoleController(req, res) {
  const { role } = req.body;
  if (!["user", "manager", "admin"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  const updated = await userModel
    .findByIdAndUpdate(req.params.id, { role }, { new: true })
    .select("name email role createdAt");

  if (!updated) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ user: updated });
}

export async function deleteUserController(req, res) {
  if (req.params.id === String(req.user._id)) {
    return res.status(400).json({ message: "You cannot delete your own account" });
  }

  const deleted = await userModel.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: "User not found" });
  }

  await taskModel.deleteMany({ user: req.params.id });
  res.json({ message: "User deleted" });
}
