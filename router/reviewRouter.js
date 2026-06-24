import express from 'express';
import { addReview, deleteReview, getReview, searchReview, updateReview } from '../controller/reviewController.js';
import { validateCountry, validateReviewerName, validateReviewText, validation } from '../middleware/validateMiddleware.js';
export const reviewRouter = express.Router();

reviewRouter.post('/review', validation, validateReviewerName, validateReviewText, validateCountry, addReview);
reviewRouter.get('/review', validation, getReview);
reviewRouter.patch('/review/:id', validation, updateReview);
reviewRouter.delete('/review/:id', validation, deleteReview);
reviewRouter.get('/review/:name', validation, searchReview);