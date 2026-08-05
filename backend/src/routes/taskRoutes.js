import express from 'express';
import { body, param, query } from 'express-validator';
import {
  createTask,
  deleteCompletedTasks,
  deleteTask,
  getStats,
  getTask,
  getTasks,
  toggleTask,
  updateTask,
} from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validateMiddleware.js';

const router = express.Router();
const objectId = param('id').isMongoId().withMessage('Valid task id is required');
const taskValidation = [
  body('title').optional().trim().isLength({ min: 2, max: 120 }).withMessage('Title must be 2-120 characters'),
  body('description').optional({ values: 'falsy' }).trim().isLength({ max: 2000 }).withMessage('Description is too long'),
  body('priority').optional().isIn(['Low', 'Medium', 'High']).withMessage('Priority must be Low, Medium, or High'),
  body('dueDate').optional({ values: 'falsy' }).isISO8601().withMessage('Due date must be a valid date'),
  body('completed').optional().isBoolean().withMessage('Completed must be true or false'),
];

router.use(protect);
router.get('/', [
  query('status').optional().isIn(['all', 'pending', 'completed']),
  query('sort').optional().isIn(['newest', 'oldest', 'priority', 'dueDate']),
], validate, getTasks);
router.get('/stats', getStats);
router.delete('/completed', deleteCompletedTasks);
router.post('/', [body('title').exists().withMessage('Title is required'), ...taskValidation], validate, createTask);
router.get('/:id', objectId, validate, getTask);
router.put('/:id', [objectId, ...taskValidation], validate, updateTask);
router.patch('/:id/toggle', objectId, validate, toggleTask);
router.delete('/:id', objectId, validate, deleteTask);

export default router;
