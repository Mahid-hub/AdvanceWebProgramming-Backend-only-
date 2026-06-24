import express from 'express';
import { createUser, getUser, updateUser, deleteUser, addCountryToUser, login, logout, profile } from '../controller/userController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateCountries, validateEmail, validateName, validatePassword, validation } from '../middleware/validateMiddleware.js';
export const userRouter = express.Router();

userRouter.post('/user', validation, validateName, validateEmail, validatePassword, validateCountries, createUser);
userRouter.get('/user', validation, getUser);
userRouter.patch('/user/:id', validation, validatePassword, updateUser);
userRouter.delete('/user/:id', validation, deleteUser);
userRouter.patch('/user/:id/country', validation, validatePassword, validateCountries, addCountryToUser);
userRouter.post('/user/login', validation, validateEmail, validatePassword, login);
userRouter.post('/user/logout', validation, logout);
userRouter.get('/user/profile', validation, authMiddleware, profile);