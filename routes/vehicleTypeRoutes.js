const express = require("express");
const VehicleType = require("../models/VehicleType");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: VehicleType
 *   description: Vehicle Type API
 */

/**
 * @swagger
 * /api/vehicle-types:
 *   post:
 *     summary: Create Vehicle Type
 *     tags: [VehicleType]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Vehicle Type Created
 */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const lastVehicle = await VehicleType.findOne().sort({
      id: -1,
    });

    const nextId = lastVehicle
      ? lastVehicle.id + 1
      : 1;

    const vehicle = await VehicleType.create({
      id: nextId,
      name: req.body.name,
    });

    res.json(vehicle);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/**
 * @swagger
 * /api/vehicle-types:
 *   get:
 *     summary: Get All Vehicle Types
 *     tags: [VehicleType]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", authMiddleware, async (req, res) => {
  const vehicles = await VehicleType.find();

  res.json(vehicles);
});

/**
 * @swagger
 * /api/vehicle-types/{id}:
 *   put:
 *     summary: Update Vehicle Type
 *     tags: [VehicleType]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Updated
 */
router.put("/:id", authMiddleware, async (req, res) => {
  const vehicle = await VehicleType.findOneAndUpdate(
    {
      id: req.params.id,
    },
    {
      name: req.body.name,
    },
    {
      new: true,
    }
  );

  res.json(vehicle);
});

/**
 * @swagger
 * /api/vehicle-types/{id}:
 *   delete:
 *     summary: Delete Vehicle Type
 *     tags: [VehicleType]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", authMiddleware, async (req, res) => {
  await VehicleType.findOneAndDelete({
    id: req.params.id,
  });

  res.json({
    message: "Deleted Successfully",
  });
});

module.exports = router;