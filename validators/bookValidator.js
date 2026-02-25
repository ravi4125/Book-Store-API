const { body } = require("express-validator");

exports.bookValidation = [
  body("title").notEmpty().withMessage("Title required"),
  body("author").notEmpty().withMessage("Author required"),
  body("price").isNumeric().withMessage("Price must be number"),
];
