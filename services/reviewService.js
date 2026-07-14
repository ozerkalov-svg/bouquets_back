import Review from '../models/Review.js';

export const listAll = async () => {
  return Review.findAll({ order: [['createdAt', 'DESC']] });
};

export const create = async (data) => {
  return Review.create(data);
};
