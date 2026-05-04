const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (err.message === 'Invalid file type') {
    return res.status(400).json({ error: 'Invalid file type' });
  }

  res.status(500).json({ error: 'Internal server error', message: err.message });
};

module.exports = errorHandler;
