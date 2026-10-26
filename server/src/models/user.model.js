import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name : {
        type: String,
        required : true,
        trim : true,
        minLength : [3, "UserName must be atleast 3 character long"],
        maxLength : [50, "UserName must be within 50 characters"]
    },
    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        lowercase : true
    },
    passwordHash : {
        type : String,
        required : true,
        select : false
    },
    role : {
        type : String,
        enum : ["student","admin","team"],
        default : "student"
    },
    refreshToken : {
        type : String,
        select : false,
    },
},{ timestamps: true })

const userModel = mongoose.model("users",userSchema);

export default userModel;