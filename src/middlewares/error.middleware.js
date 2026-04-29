const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  res.status(400).json({
    error: err.message || "Error interno"
  });
};

module.exports = errorHandler;
