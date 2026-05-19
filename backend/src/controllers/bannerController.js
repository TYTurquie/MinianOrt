const store = require('../data/store');
const fs = require('fs');

exports.getBanners = async (req, res) => {
  try {
    const banners = store
      .getAll('banners')
      .filter((banner) => banner.isActive)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    res.json(banners);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch banners', message: error.message });
  }
};

exports.getBannerById = async (req, res) => {
  try {
    const banner = store.findById('banners', req.params.id);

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
    let finalImageUrl = imageUrl;

    if (req.file) {
      imagePath = req.file.path;
      finalImageUrl = `/uploads/${req.file.filename}`;
    }

    const banner = store.createItem('banners', {
      title,
      description,
      imageUrl: finalImageUrl,
      imagePath,
      order: order !== undefined ? Number(order) : 0,
      isActive: true
    });

    res.status(201).json(banner);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create banner', message: error.message });
  }
};

exports.updateBanner = async (req, res) => {
  try {
    const banner = store.findById('banners', req.params.id);

    if (!banner) {
      return res.status(404).json({ error: 'Banner not found' });
    }

    const { title, description, imageUrl, order, isActive } = req.body;
    const updates = {};

    if (req.file) {
      if (banner.imagePath && fs.existsSync(banner.imagePath)) {
        fs.unlinkSync(banner.imagePath);
      }
      updates.imagePath = req.file.path;
      updates.imageUrl = `/uploads/${req.file.filename}`;
    }

    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (imageUrl !== undefined) updates.imageUrl = imageUrl;
    if (order !== undefined) updates.order = Number(order);
    if (isActive !== undefined) updates.isActive = isActive === true || isActive === 'true';

    const updatedBanner = store.updateItem('banners', req.params.id, updates);
    res.json(updatedBanner);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update banner', message: error.message });
  }
};

exports.deleteBanner = async (req, res) => {
  try {
    const banner = store.findById('banners', req.params.id);

    if (!banner) {
      return res.status(404).json({ error: 'Banner not found' });
    }

    if (banner.imagePath && fs.existsSync(banner.imagePath)) {
      fs.unlinkSync(banner.imagePath);
    }

    store.deleteItem('banners', req.params.id);
    res.json({ message: 'Banner deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete banner', message: error.message });
  }
};
