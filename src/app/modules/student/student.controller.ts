import { Request, Response } from 'express';
import { StudentServices } from './student.service';
// import studentJoiSchema from './student.validation';
import { studentZodSchema } from './student.validation';

const createStudent = async (req: Request, res: Response) => {
  try {
    const student = req.body.student;

    // creating schema validation using zod
    const zodParseData = await studentZodSchema.parse(student);

    // data validation using joi
    // const { error, value } = studentJoiSchema.validate(student);
    // will call service function to sent this data
    const result = await StudentServices.createStudentIntoDB(zodParseData);
    // if (error) {
    //   res.status(500).json({
    //     success: false,
    //     message: 'Somethng went wrong',
    //     error,
    //   });
    // }
    // send response to the user
    res.status(200).json({
      success: true,
      message: 'Successfully user created',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Somethng went wrong',
      error,
    });
  }
};

const getAllStudents = async (req: Request, res: Response) => {
  try {
    const result = await StudentServices.getAllStudentFromDB();
    res.status(200).json({
      success: true,
      message: 'Getting all student data',
      data: result,
    });
  } catch (error) {
    console.log(error);
  }
};

const getSingleStudent = async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await StudentServices.getSingleStudentFromDB(id);
  res.status(200).json({
    success: true,
    message: 'Single student data',
    data: result,
  });
};
const deleteStudent = async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await StudentServices.deleteStudentFromDB(id);
  res.status(200).json({
    success: true,
    message: 'Deleted Successfully',
    data: result,
  });
};

export const StudentController = {
  createStudent,
  getAllStudents,
  getSingleStudent,
  deleteStudent,
};
