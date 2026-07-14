import * as reviewService from '../services/reviewService.js';

export const getAll = async (req, res, next) => {
  try {
    const items = await reviewService.listAll();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

export const addOne = async (req, res, next) => {
  try {
    const item = await reviewService.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};
