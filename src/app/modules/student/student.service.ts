import { StudentModel } from '../student.model';
import { TStudent } from './student.interface';

const createStudentIntoDB = async (studentData: TStudent) => {
  if (await StudentModel.isUserExists(studentData.id)) {
    throw new Error('User already exists');
  }
  const result = await StudentModel.create(studentData); // builtin static method
  // const studentInstance = new StudentModel(studentData);
  // const result = await studentInstance.save(); // builtin instance method
  // custom instance method
  // if (await result.isUserExists(studentData.id)) {
  //   throw new Error('User already exists');
  // }

  // for a custom static method

  return result;
};

const getAllStudentFromDB = async () => {
  const result = await StudentModel.find();
  return result;
};

const getSingleStudentFromDB = async (id: string) => {
  const result = await StudentModel.findOne({ id });
  // $match == $find
  // const result = await StudentModel.aggregate([{ $match: { id } }]);
  return result;
};

const deleteStudentFromDB = async (id: string) => {
  const result = await StudentModel.updateOne({ id }, { isDeleted: true });
  return result;
};

export const StudentServices = {
  createStudentIntoDB,
  getAllStudentFromDB,
  getSingleStudentFromDB,
  deleteStudentFromDB,
};
