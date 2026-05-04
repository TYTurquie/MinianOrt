const { Banner } = require('../models');
const fs = require('fs');
const path = require('path');

exports.getBanners = async (req, res) => {
  try {
    const banners = await Banner.findAll({
      where: { isActive: true },
      order: [['order', 'ASC']]
    });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch banners', message: error.message });
  }
};

exports.getBannerById = async (req, res) => {
  try {
    const banner = await Banner.findByPk(req.params.id);

    if (!banner) {
      return res.status(404).json({ error: 'Banner not found' });
    }

    res.json(banner);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch banner', message: error.message });
  }
};

exports.createBanner = async (req, res) => {
  try {
    const { title, description, imageUrl, order } = req.body;
    let imagePath = null;

    if (req.file) {
      imagePath = req.file.path;
    }

    const banner = await Banner.create({
      title,
      description,
      imageUrl: imageUrl || `/uploads/${req.file?.filename}`,
      imagePath,
      order: order || 0
    });

    res.status(201).json(banner);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create banner', message: error.message });
  }
};

exports.updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findByPk(req.params.id);

    if (!banner) {
      return res.status(404).json({ error: 'Banner not found' });
    }

    const { title, description, imageUrl, order, isActive } = req.body;

    // Handle file upload
    if (req.file) {
      if (banner.imagePath && fs.existsSync(banner.imagePath)) {
        fs.unlinkSync(banner.imagePath);
      }
      banner.imagePath = req.file.path;
      banner.imageUrl = `/uploads/${req.file.filename}`;
    }

    banner.title = title || banner.title;
    banner.description = description || banner.description;
    if (imageUrl) banner.imageUrl = imageUrl;
    if (order !== undefined) banner.order = order;
    if (isActive !== undefined) banner.isActive = isActive;

    await banner.save();
    res.json(banner);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update banner', message: error.message });
  }
};

exports.deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findByPk(req.params.id);

    if (!banner) {
      return res.status(404).json({ error: 'Banner not found' });
    }

    if (banner.imagePath && fs.existsSync(banner.imagePath)) {
      fs.unlinkSync(banner.imagePath);
    }

    await banner.destroy();
    res.json({ message: 'Banner deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete banner', message: error.message });
  }
};
