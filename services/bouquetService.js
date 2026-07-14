import Bouquet from '../models/Bouquet.js';
import ApiError from '../helpers/ApiError.js';

export const listAll = async (filter = {}, options = {}) => {
  const where = {};
  if (filter.favorite !== undefined) {
    where.favorite = filter.favorite;
  }

  const { page = 1, limit = 8 } = options;
  const offset = (page - 1) * limit;

  return Bouquet.findAll({
    where,
    order: [['createdAt', 'DESC']],
    limit,
    offset,
  });
};

export const getById = async (id) => {
  const item = await Bouquet.findByPk(id);
  if (!item) throw new ApiError(404, 'Not found');
  return item;
};

export const create = async (data) => {
  return Bouquet.create(data);
};

export const update = async (id, data) => {
  const item = await Bouquet.findByPk(id);
  if (!item) throw new ApiError(404, 'Not found');
  await item.update(data);
  return item;
};

export const remove = async (id) => {
  const item = await Bouquet.findByPk(id);
  if (!item) throw new ApiError(404, 'Not found');
  await item.destroy();
  return item;
};

export const setFavorite = async (id, data) => {
  const item = await Bouquet.findByPk(id);
  if (!item) throw new ApiError(404, 'Not found');
  await item.update({ favorite: data.favorite });
  return item;
};

export const setPhoto = async (id, photoURL) => {
  const item = await Bouquet.findByPk(id);
  if (!item) throw new ApiError(404, 'Not found');
  await item.update({ photoURL });
  return item;
};
