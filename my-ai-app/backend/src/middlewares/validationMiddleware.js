const { body, validationResult } = require('express-validator');

exports.validatePrompt = [
  body('prompt')
    .not().isEmpty().withMessage('Prompt cannot be empty.')
    .trim()
    .escape(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];
