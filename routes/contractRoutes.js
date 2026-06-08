const express = require("express");
const router = express.Router();
const Contract = require("../models/Contract");
const Counter = require("../models/counter");
const auth = require("../middleware/auth");
/**
 * @swagger
 * tags:
 *   name: Contract
 *   description: Contract Management API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Contract:
 *       type: object
 *       properties:
 *         sellerUserId:
 *           type: number
 *         sellerUserFullName:
 *           type: string
 *         sellerDealStatus:
 *           type: string
 *         sellerDealActive:
 *           type: boolean
 *         sellerDealComplete:
 *           type: boolean
 *
 *         vehicleTypeOptionId:
 *           type: number

 *         vehicleTypeOptionName:
 *           type: string
 *
 
 *
 *         carInfoId:
 *           type: number
 *         carInfoRegistrationNo:
 *           type: string
 *         carInfoVehicleDesignation:
 *           type: string
 *         carInfoTradeName:
 *           type: string
 *         carInfoYearModel:
 *           type: string
 *         carInfoVehicleYears:
 *           type: number
 *
 *         buyerUserId:
 *           type: number
 *         buyerDealStatus:
 *           type: string
 *         buyerDealConnected:
 *           type: boolean
 *         buyerDealConfirmed:
 *           type: boolean
 */

/**
 * @swagger
 * /api/contracts:
 *   post:
 *     summary: Create Contract
 *     tags: [Contract]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Contract'
 *     responses:
 *       201:
 *         description: Contract created successfully
 *       500:
 *         description: Server error
 */

router.post("/",auth, async (req, res) => {
  try {
    const counter = await Counter.findOneAndUpdate(
      { name: "contract" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const contract = new Contract({
      ...req.body,
      id: counter.seq,   // ✅ ALWAYS set id
    });

    const saved = await contract.save();

    res.status(201).json({
      success: true,
      message: "Contract created successfully",
      data: saved,
    });

  } catch (error) {
    console.log("❌ ERROR:", error); // 👈 important debug
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * @swagger
 * /api/contracts:
 *   get:
 *     summary: Get all contracts
 *     tags: [Contract]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of contracts
 *       500:
 *         description: Server error
 */
router.get("/", auth,async (req, res) => {
  try {
    const contracts = await Contract.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contracts.length,
      data: contracts,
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
 * /api/contracts/{id}:
 *   get:
 *     summary: Get contract by id
 *     tags: [Contract]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Contract details
 *       404:
 *         description: Contract not found
 *       500:
 *         description: Server error
 */
router.get("/:id", auth,async (req, res) => {
  try {
    const contract = await Contract.findById(req.params.id);

    if (!contract) {
      return res.status(404).json({
        success: false,
        message: "Contract not found",
      });
    }

    res.status(200).json({
      success: true,
      data: contract,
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
 * /api/contracts/{id}:
 *   put:
 *     summary: Update contract
 *     tags: [Contract]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Contract'
 *     responses:
 *       200:
 *         description: Contract updated successfully
 *       404:
 *         description: Contract not found
 *       500:
 *         description: Server error
 */
router.put("/:id",auth, async (req, res) => {
  try {
    const updated = await Contract.findOneAndUpdate(
      { id: Number(req.params.id) },   
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Contract not found",
      });
    }

    res.json({
      success: true,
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
 * /api/contracts/{id}:
 *   delete:
 *     summary: Delete contract
 *     tags: [Contract]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Contract deleted successfully
 *       404:
 *         description: Contract not found
 *       500:
 *         description: Server error
 */
router.delete("/:id", auth,async (req, res) => {
  try {
    const deleted = await Contract.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Contract not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contract deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;