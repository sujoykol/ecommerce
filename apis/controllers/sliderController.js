// controllers/productController.js
const { Brand, Slider } = require('../models');
const { Op } = require("sequelize");
const slider = require('../models/slider');
//console.log("Looking for models in:", require("path").resolve(__dirname, "../models"));

exports.create = async (req, res) => {
  const { name } = req.body;
  const image = req.file?.filename || null;
  try {
    const brand = await Slider.create({ name, image });
    res.json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.getAll = async (req, res) => {
  const { search = "", page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;

  try {
    const { Op } = require("sequelize");
    const whereClause = search
      ? {
          [Op.or]: [
            { name: { [Op.like]: `%${search}%` } },
            
          ],
        }
      : {};

    const { count, rows } = await Slider.findAndCountAll({
      where: whereClause,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["id", "DESC"]],
    });

    res.json({
      sliders: rows,
      total: count,
      currentPage: parseInt(page),
      totalPages: Math.ceil(count / limit),
    });
  } catch (err) {
    console.error("Search Error:", err);
    res.status(500).json({ error: err.message });
  }
};




exports.getBrandById = async (req, res) => {
  try {
    const id = req.params.id;
    const brand = await Slider.findByPk(id);
    if (!brand) {
      return res.status(404).json({ message: 'brand not found' });
    }
    res.json(brand);
  } catch (error) {
    console.error('Error fetching brand  by ID:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


exports.update = async (req, res) => {
  const { id } = req.params;
 const { name } = req.body;
  const image = req.file?.filename;

  try {
    const brand = await Slider.findByPk(id);
    if (!brand) return res.status(404).json({ message: "Not found" });
    brand.name = name;
    if (image) brand.image = image;
    await brand.save();
    res.json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Slider.destroy({ where: { id } });
    res.json({ deleted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateSliderStatus = async (req, res) => {
  try {
    console.log("Params:", req.params);
    console.log("Body:", req.body);

    const { id } = req.params;
    const { status } = req.body;

    // ✅ check status
    if (status === undefined) {
      return res.status(400).json({ error: "Status is required" });
    }

    const updated = await Slider.update(
      { status: Number(status) },   // ✅ force integer
      { where: { id } }
    );

    if (updated[0] === 0) {
      return res.status(404).json({ error: "Slider not found" });
    }

    res.json({ message: "Status updated successfully" });

  } catch (err) {
    console.error("🔥 ERROR:", err);   // 👈 VERY IMPORTANT
    res.status(500).json({ error: err.message });
  }
};
exports.getActiveSliders = async (req, res) => {
  try {
    const sliders = await Slider.findAll({
      where: { status: 1 }
    });

    res.json(sliders); // ✅ no "not found"
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
