const express = require("express");
const router = express.Router();

const controller = require("../controllers/bookController");
const { bookValidation } = require("../validators/bookValidator");

router.post("/add", bookValidation, controller.addBook);
router.get("/", controller.getBooks);
router.get("/:id", controller.getBookById);
router.put("/:id", controller.updateBook);
router.delete("/:id", controller.deleteBook);

module.exports = router;
