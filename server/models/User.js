import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // Capital "String", and `required` needs a value
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  resume: { type: String },
  image: { type: String, required: true },
});

const User = mongoose.model('User', userSchema); // Capitalized model name by convention

export default User;
 