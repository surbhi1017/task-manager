import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';

const authResponse = (user) => ({
  user: { id: user._id, name: user.name, email: user.email },
  token: generateToken(user._id),
});

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (await User.exists({ email })) {
      res.status(409);
      throw new Error('Email is already registered');
    }
    const user = await User.create({ name, email, password });
    res.status(201).json(authResponse(user));
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }
    res.json(authResponse(user));
  } catch (error) {
    next(error);
  }
};

export const me = (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email } });
};
