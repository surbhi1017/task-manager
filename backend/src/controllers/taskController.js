import Task from '../models/Task.js';

const userTaskQuery = (req, extra = {}) => ({ user: req.user._id, ...extra });
const priorityRank = { High: 1, Medium: 2, Low: 3 };

export const createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, user: req.user._id });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const getTasks = async (req, res, next) => {
  try {
    const { status = 'all', search = '', sort = 'newest' } = req.query;
    const query = userTaskQuery(req);
    if (status === 'pending') query.completed = false;
    if (status === 'completed') query.completed = true;
    if (search.trim()) query.$or = [
      { title: { $regex: search.trim(), $options: 'i' } },
      { description: { $regex: search.trim(), $options: 'i' } },
    ];

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      dueDate: { dueDate: 1, createdAt: -1 },
    };

    let tasks = await Task.find(query).sort(sortMap[sort] || sortMap.newest).lean();
    if (sort === 'priority') tasks = tasks.sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority]);
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne(userTaskQuery(req, { _id: req.params.id }));
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(userTaskQuery(req, { _id: req.params.id }), req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete(userTaskQuery(req, { _id: req.params.id }));
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.json({ message: 'Task deleted' });
  } catch (error) {
    next(error);
  }
};

export const toggleTask = async (req, res, next) => {
  try {
    const task = await Task.findOne(userTaskQuery(req, { _id: req.params.id }));
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    task.completed = !task.completed;
    await task.save();
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const deleteCompletedTasks = async (req, res, next) => {
  try {
    const result = await Task.deleteMany(userTaskQuery(req, { completed: true }));
    res.json({ message: 'Completed tasks deleted', deletedCount: result.deletedCount });
  } catch (error) {
    next(error);
  }
};

export const getStats = async (req, res, next) => {
  try {
    const now = new Date();
    const [total, completed, pending, overdue] = await Promise.all([
      Task.countDocuments(userTaskQuery(req)),
      Task.countDocuments(userTaskQuery(req, { completed: true })),
      Task.countDocuments(userTaskQuery(req, { completed: false })),
      Task.countDocuments(userTaskQuery(req, { completed: false, dueDate: { $lt: now } })),
    ]);
    res.json({ total, completed, pending, overdue });
  } catch (error) {
    next(error);
  }
};
