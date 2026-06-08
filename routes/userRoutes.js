const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const { getCurrentUser } = require("../controllers/userController");
/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Get current user
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
// 👇 protected route
router.get("/me", auth, getCurrentUser);

module.exports = router;