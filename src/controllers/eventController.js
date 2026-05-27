const Event = require('../models/Event');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

const buildEventFilter = (query) => {
  const filter = {};

  if (query.city) filter.city = query.city.toLowerCase();
  if (query.country) filter.country = query.country.toLowerCase();
  if (query.category) filter.category = query.category.toLowerCase();
  if (query.isOnline !== undefined) filter.isOnline = query.isOnline === 'true';

  if (query.from || query.to) {
    filter.eventDate = {};
    if (query.from) filter.eventDate.$gte = new Date(query.from);
    if (query.to) filter.eventDate.$lte = new Date(query.to);
  }

  if (query.search) {
    filter.$text = { $search: query.search };
  }

  return filter;
};

const createEvent = catchAsync(async (req, res) => {
  const payload = {
    ...req.body,
    city: req.body.city?.toLowerCase(),
    country: req.body.country?.toLowerCase(),
    category: req.body.category?.toLowerCase(),
    tags: Array.isArray(req.body.tags)
      ? req.body.tags.map((tag) => String(tag).toLowerCase())
      : [],
    createdBy: req.user._id,
  };

  const event = await Event.create(payload);

  res.status(201).json({
    status: 'success',
    data: { event },
  });
});

const getAllEvents = catchAsync(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
  const skip = (page - 1) * limit;
  const filter = buildEventFilter(req.query);

  const events = await Event.find(filter)
    .sort({ eventDate: 1, createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate('createdBy', 'name email role');

  const total = await Event.countDocuments(filter);

  res.status(200).json({
    status: 'success',
    results: events.length,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
    data: { events },
  });
});

const getEvent = catchAsync(async (req, res, next) => {
  const event = await Event.findById(req.params.id).populate('createdBy', 'name email role');

  if (!event) {
    return next(new AppError('Event not found.', 404));
  }

  res.status(200).json({
    status: 'success',
    data: { event },
  });
});

const updateEvent = catchAsync(async (req, res, next) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return next(new AppError('Event not found.', 404));
  }

  if (event.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('You can only update events you created.', 403));
  }

  const updateData = { ...req.body };

  if (updateData.city) updateData.city = updateData.city.toLowerCase();
  if (updateData.country) updateData.country = updateData.country.toLowerCase();
  if (updateData.category) updateData.category = updateData.category.toLowerCase();
  if (updateData.tags) {
    updateData.tags = Array.isArray(updateData.tags)
      ? updateData.tags.map((tag) => String(tag).toLowerCase())
      : updateData.tags;
  }

  const updatedEvent = await Event.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  }).populate('createdBy', 'name email role');

  res.status(200).json({
    status: 'success',
    data: { event: updatedEvent },
  });
});

const deleteEvent = catchAsync(async (req, res, next) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return next(new AppError('Event not found.', 404));
  }

  if (event.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('You can only delete events you created.', 403));
  }

  await Event.findByIdAndDelete(req.params.id);

  res.status(204).json({
    status: 'success',
    data: null,
  });
});

module.exports = {
  createEvent,
  getAllEvents,
  getEvent,
  updateEvent,
  deleteEvent,
};
