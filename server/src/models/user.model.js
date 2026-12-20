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
    studentId : {
        type : String,
        required : true,
        unique : true,
        sparse : true,
        trim : true,
        minLength : [1, "Student ID is required"],
        maxLength : [50, "Student ID must be within 50 characters"]
    },
    academicSection : {
        type : String,
        required : true,
        trim : true,
        minLength : [1, "Academic section is required"],
        maxLength : [100, "Academic section must be within 100 characters"]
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