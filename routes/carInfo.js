const express = require("express");
const router = express.Router();
const CarInfo = require("../models/CarInfo");

/**
 * @swagger
 * /api/carinfo:
 *   post:
 *     summary: Create CarInfo
 *     tags: [CarInfo]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: CarInfo created successfully
 */

router.post("/", async (req, res) => {
  try {
    const car = new CarInfo(req.body);
    const saved = await car.save();

    res.status(201).json({
      success: true,
      message: "CarInfo created successfully",
      data: saved,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * @swagger
 * /api/carinfo:
 *   get:
 *     summary: Get all CarInfo
 *     tags: [CarInfo]
 *     responses:
 *       200:
 *         description: List of CarInfo
 */

router.get("/", async (req, res) => {
  try {
    const data = await CarInfo.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});



/**
 * @swagger
 * /api/carinfo/{id}:
 *   get:
 *     summary: Get CarInfo by ID
 *     tags: [CarInfo]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: CarInfo details
 */

router.get("/:id", async (req, res) => {
  try {
    const car = await CarInfo.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: "CarInfo not found",
      });
    }

    res.json({
      success: true,
      data: car,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


/**
 * @swagger
 * /api/carinfo/{id}:
 *   put:
 *     summary: Update CarInfo
 *     tags: [CarInfo]
 */

router.put("/:id", async (req, res) => {
  try {
    const updated = await CarInfo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "CarInfo not found",
      });
    }

    res.json({
      success: true,
      message: "CarInfo updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * @swagger
 * /api/carinfo/{id}:
 *   delete:
 *     summary: Delete CarInfo
 *     tags: [CarInfo]
 */

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await CarInfo.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "CarInfo not found",
      });
    }

    res.json({
      success: true,
      message: "CarInfo deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;