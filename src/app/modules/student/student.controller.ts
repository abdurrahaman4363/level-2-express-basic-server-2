import { Request, Response } from 'express';
import { StudentServices } from './student.service';

const createStudent = async (req: Request, res: Response) => {
  try {
    const student = req.body.student;
    // will call service function to sent this data
    const result = await StudentServices.createStudentIntoDB(student);

    // send response to the user
    res.status(200).json({
      success: true,
      message: 'Successfully user created',
      data: result,
    });
  } catch (error) {
    console.log(error);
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

export const StudentController = {
  createStudent,
  getAllStudents,
  getSingleStudent,
};
