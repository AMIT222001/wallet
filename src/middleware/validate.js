// middlewares/validate.js
export function validate(schema) {
  return (req, res, next) => {
    try {
      schema.parse(req.body);
      next();
    } catch (err) {
      if (err.name === "ZodError" && Array.isArray(err.errors)) {
        // Map to clean format
        const errors = err.errors.map(e => ({
          field: e.path.join("."),
          message: e.message
        }));

        return res.status(400).json({
          success: false,
          errors   // <-- send as array, not string
        });
      }

      // fallback for other errors
      return res.status(500).json({
        success: false,
        message: err.message || "Server error"
      });
    }
  };
}
