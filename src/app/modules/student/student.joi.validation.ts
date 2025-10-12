import Joi from 'joi';

// 🔹 UserName Validation
const userNameJoiSchema = Joi.object({
  firstName: Joi.string()
    .trim()
    .max(20)
    .required()
    .custom((value, helpers) => {
      const formatted = value.charAt(0).toUpperCase() + value.slice(1);
      if (formatted !== value) {
        return helpers.error('any.invalid', { value });
      }
      return value;
    })
    .messages({
      'any.required': 'First Name is Required.',
      'string.max': 'Maximum length less than 20',
      'any.invalid': '{#value} is not in capitalize format',
    }),

  middleName: Joi.string().allow('', null),

  lastName: Joi.string()
    .required()
    .pattern(/^[A-Za-z]+$/)
    .messages({
      'any.required': 'Last Name is required',
      'string.pattern.base': '{#value} is not valid',
    }),
});

// 🔹 Guardian Validation
const guardianJoiSchema = Joi.object({
  fatherName: Joi.string().required().messages({
    'any.required': 'Father Name is required',
  }),
  fatherOccupation: Joi.string().required().messages({
    'any.required': 'Father Occupation is required',
  }),
  fatherContactNo: Joi.string().required().messages({
    'any.required': 'Father Contact Number is required',
  }),
  motherName: Joi.string().required().messages({
    'any.required': 'Mother Name is required',
  }),
  motherOccupation: Joi.string().required().messages({
    'any.required': 'Mother Occupation is required',
  }),
  motherContactNo: Joi.string().required().messages({
    'any.required': 'Mother Contact Number is required',
  }),
});

// 🔹 Local Guardian Validation
const localGuardianJoiSchema = Joi.object({
  name: Joi.string().required().messages({
    'any.required': 'Local Guardian Name is required',
  }),
  occupation: Joi.string().required().messages({
    'any.required': 'Local Guardian Occupation is required',
  }),
  contactNo: Joi.string().required().messages({
    'any.required': 'Local Guardian Contact Number is required',
  }),
  addres: Joi.string().required().messages({
    'any.required': 'Local Guardian Address is required',
  }),
});

// 🔹 Main Student Schema
const studentJoiSchema = Joi.object({
  id: Joi.string().required().messages({
    'any.required': 'Student ID is required',
  }),

  name: userNameJoiSchema.required().messages({
    'any.required': 'Name object is required',
  }),

  gender: Joi.string().valid('Male', 'Female', 'Other').required().messages({
    'any.only':
      "The gender field can only be one of the following: 'Male', 'Female', 'Other'",
    'any.required': 'Gender is required',
  }),

  dateOfBirth: Joi.string().optional(),

  email: Joi.string().email().required().messages({
    'string.email': '{#value} is not valid',
    'any.required': 'Email is required',
  }),

  contactNo: Joi.string().required().messages({
    'any.required': 'Contact Number is required',
  }),

  emergencyContactNo: Joi.string().required().messages({
    'any.required': 'Emergency Contact Number is required',
  }),

  bloodGroup: Joi.string()
    .valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')
    .messages({
      'any.only': '{#value} is not valid',
    }),

  presentAddress: Joi.string().required().messages({
    'any.required': 'Present Address is required',
  }),

  permanentAddress: Joi.string().required().messages({
    'any.required': 'Permanent Address is required',
  }),

  gurdian: guardianJoiSchema.required().messages({
    'any.required': 'Guardian information is required',
  }),

  localGurgian: localGuardianJoiSchema.required().messages({
    'any.required': 'Local Guardian information is required',
  }),

  profileImg: Joi.string().uri().optional().messages({
    'string.uri': 'Profile image must be a valid URL',
  }),

  isActive: Joi.string().valid('active', 'blocked').default('active').messages({
    'any.only': "isActive must be either 'active' or 'blocked'",
  }),
});

export default studentJoiSchema;
