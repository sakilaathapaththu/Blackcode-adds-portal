// Manage accounts from the server's terminal. Run inside backend/ so .env is found.
//
//   node scripts/account.js admins                          list administrator accounts
//   node scripts/account.js admin <username>                make an account an administrator
//   node scripts/account.js user <username>                 remove administrator rights
//   node scripts/account.js password <username> <password>  set a new password
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../db/db.js";
import User from "../models/User.js";

const ADMIN = "provider"; // the app's name for the administrator role
const [command, username, password] = process.argv.slice(2);

async function findAccount() {
  const user = await User.findOne({ username: String(username).toLowerCase() });
  if (!user) throw new Error(`No account with username "${username}"`);
  return user;
}

const commands = {
  async admins() {
    const admins = await User.find({ role: ADMIN }).select("username email createdAt");
    console.table(admins.map((a) => ({ username: a.username, email: a.email, created: a.createdAt })));
  },
  async admin() {
    const user = await findAccount();
    user.role = ADMIN;
    await user.save();
    console.log(`${user.username} is now an administrator`);
  },
  async user() {
    const user = await findAccount();
    user.role = "user";
    await user.save();
    console.log(`${user.username} is now a normal user`);
  },
  async password() {
    if (!password) throw new Error("Give the new password as the last argument");
    const user = await findAccount();
    user.password = password; // the model hashes it on save
    await user.save();
    console.log(`Password changed for ${user.username}`);
  },
};

if (!commands[command]) {
  console.log("Usage: node scripts/account.js admins | admin <u> | user <u> | password <u> <new>");
  process.exit(1);
}

await connectDB();
try {
  await commands[command]();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
