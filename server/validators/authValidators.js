import { body } from 'express-validator';

export const registerRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),

  body('email').trim().toLowerCase().isEmail().withMessage('A valid email is required'),

  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

export const loginRules = [
  body('email').trim().toLowerCase().isEmail().withMessage('A valid email is required'),

  body('password').notEmpty().withMessage('Password is required'),
];
