const { News } = require('../models');
const fs = require('fs');

exports.getNews = async (req, res) => {
  try {
    const news = await News.findAll({
      where: { isActive: true },
      order: [['publishedAt', 'DESC']]
    });
    res.json(news);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch news', message: error.message });
  }
};

exports.getFeaturedNews = async (req, res) => {
  try {
    const news = await News.findAll({
      where: { isActive: true, featured: true },
      limit: 5,
      order: [['publishedAt', 'DESC']]
    });
    res.json(news);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch featured news', message: error.message });
  }
};

exports.getNewsById = async (req, res) => {
  try {
    const news = await News.findByPk(req.params.id);

    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }

    res.json(news);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch news', message: error.message });
  }
};

exports.createNews = async (req, res) => {
  try {
    const { title, content, excerp, featured, publishedAt } = req.body;
    let imageUrl = null;
    let imagePath = null;

    if (req.file) {
      imagePath = req.file.path;
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const news = await News.create({
      title,
      content,
      excerp,
      imageUrl,
      imagePath,
      featured: featured || false,
      publishedAt: publishedAt || new Date()
    });

    res.status(201).json(news);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create news', message: error.message });
  }
};

exports.updateNews = async (req, res) => {
  try {
    const news = await News.findByPk(req.params.id);

    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }

    const { title, content, excerp, featured, publishedAt, isActive } = req.body;

    if (req.file) {
      if (news.imagePath && fs.existsSync(news.imagePath)) {
        fs.unlinkSync(news.imagePath);
      }
      news.imagePath = req.file.path;
      news.imageUrl = `/uploads/${req.file.filename}`;
    }

    news.title = title || news.title;
    news.content = content || news.content;
    news.excerp = excerp || news.excerp;
    if (featured !== undefined) news.featured = featured;
    if (publishedAt) news.publishedAt = publishedAt;
    if (isActive !== undefined) news.isActive = isActive;

    await news.save();
    res.json(news);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update news', message: error.message });
  }
};

exports.deleteNews = async (req, res) => {
  try {
    const news = await News.findByPk(req.params.id);

    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }

    if (news.imagePath && fs.existsSync(news.imagePath)) {
      fs.unlinkSync(news.imagePath);
    }

    await news.destroy();
    res.json({ message: 'News deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete news', message: error.message });
  }
};
