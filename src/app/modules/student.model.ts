import bcrypt from 'bcrypt';
import { Schema, model } from 'mongoose';
import validator from 'validator';
import config from '../config';
import {
  TGuardian,
  TLocalGuardian,
  TStudent,
  // TStudentMethods,
  // TStudentModel,
  TStudentStaticModel,
  TUserName,
} from './student/student.interface';

const userNameSchema = new Schema<TUserName>({
  firstName: {
    type: String,
    required: [true, 'First Name is Required.'],
    trim: true,
    maxlength: [20, 'Maximum length less than 20'],
    validate: {
      validator: function (value) {
        const firstNameStr = value.charAt(0).toUpperCase() + value.slice(1);
        return firstNameStr === value;
      },
      message: '{VALUE} is not in capitalize format',
    },
  },
  middleName: { type: String },
  lastName: {
    type: String,
    required: [true, 'Last Name is required'],
    validate: {
      validator: (value: string) => validator.isAlpha(value),
      message: '{VALUE} is not valid',
    },
  },
});

const gurdianSchema = new Schema<TGuardian>({
  fatherName: { type: String, required: true },
  fatherOccupation: { type: String, required: true },
  fatherContactNo: { type: String, required: true },
  motherName: { type: String, required: true },
  motherOccupation: { type: String, required: true },
  motherContactNo: { type: String, required: true },
});

const localGurdianSchema = new Schema<TLocalGuardian>({
  name: { type: String, required: true },
  occupation: { type: String, required: true },
  contactNo: { type: String, required: true },
  address: { type: String, required: true },
});
// for instance method
// const studentSchema = new Schema<TStudent, TStudentModel, TStudentMethods>({})
// static method
const studentSchema = new Schema<TStudent, TStudentStaticModel>(
  {
    id: { type: String, unique: true, required: true },
    password: {
      type: String,
      required: true,
      maxLength: [20, "password can't be more than 20 character"],
    },
    name: { type: userNameSchema, required: true },
    gender: {
      type: String,
      enum: {
        values: ['Male', 'Female', 'Other'],
        message:
          "The gender field can only be one of the following:'Male','Female','Other'",
      },
      required: true,
    }, // enum --> predefined field thakle use kore
    dateOfBirth: { type: String },
    email: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: (value) => validator.isEmail(value),
        message: '{VALUE} is not valid',
      },
    },
    contactNo: { type: String, required: true },
    emergencyContactNo: { type: String, required: true },
    bloodGroup: {
      type: String,
      enum: {
        values: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        message: '{VALUE} is not valid',
      },
    },
    presentAddress: { type: String, required: true },
    permanentAddress: { type: String, required: true },
    guardian: { type: gurdianSchema, required: true },
    localGuardian: { type: localGurdianSchema, required: true },
    profileImg: { type: String },
    isActive: { type: String, enum: ['active', 'blocked'], default: 'active' },
    isDeleted: { type: Boolean, default: false },
  },
  {
    toJSON: {
      virtuals: true,
    },
  },
);

// virtual
studentSchema.virtual('fullName').get(function () {
  return `${this.name.firstName}  ${this.name.middleName}  ${this.name.lastName}`;
});

// pre save middleware/hook
studentSchema.pre('save', async function (next) {
  // what is this here ? --> here this is a current document which user provide to save
  this.password = await bcrypt.hash(
    this.password,
    Number(config.bcrypt_salt_rounds),
  );
  next();
});

studentSchema.post('save', function (doc, next) {
  // what is doc here ? --> here doc is a after saving document which user provide to save
  doc.password = '';
  next();
});

// query middleware
studentSchema.pre('find', function (next) {
  // what is this here ? --> here this is a current query
  // this.find() --> current je execute hocche tar age kichu korthe chaile
  this.find({ isDeleted: { $ne: true } });
  next();
});
studentSchema.pre('findOne', function (next) {
  // what is this here ? --> here this is a current query
  // this.find() --> current je execute hocche tar age kichu korthe chaile
  this.find({ isDeleted: { $ne: true } });
  next();
});
studentSchema.pre('aggregate', function (next) {
  // what is this here ? --> here this is a current query
  // this.find() --> current je execute hocche tar age kichu korthe chaile
  this.pipeline().unshift({ $match: { isDeleted: { $ne: true } } });
  next();
});

// creating a custom static method
studentSchema.statics.isUserExists = async function (id: string) {
  const existingUser = await StudentModel.findOne({ id });
  return existingUser;
};

// custom instance methods
// studentSchema.methods.isUserExists = async function (id: string) {
//   const existingUser = await StudentModel.findOne({ id });
//   return existingUser;
// };

export const StudentModel = model<TStudent, TStudentStaticModel>(
  'Student',
  studentSchema,
);
