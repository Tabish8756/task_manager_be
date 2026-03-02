import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
   firstName: { 
      type: String, 
      required: [true, 'First name is required'],
      trim: true,
      minlength: [2, 'First name must be at least 2 characters'],
      maxlength: [50, 'First name cannot exceed 50 characters']
   },
   lastName: { 
      type: String, 
      required: [true, 'Last name is required'],
      trim: true,
      minlength: [2, 'Last name must be at least 2 characters'],
      maxlength: [50, 'Last name cannot exceed 50 characters']
   },
   mobileNumber: { 
      type: String, 
      required: [true, 'Mobile number is required'],
      unique: true,
      trim: true,
      match: [/^\d{10}$/, 'Mobile number must be exactly 10 digits']
   },
   password: { 
      type: String, 
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters']
   },
},
{
   timestamps: true  // auto manages createdAt & updatedAt — no need to define manually
})

const User = mongoose.model('User', userSchema);

export default User;