const store = require('../data/store');
const fs = require('fs');

exports.getNews = async (req, res) => {
  try {
    const news = store
      .getAll('news')
      .filter((item) => item.isActive)
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    res.json(news);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch news', message: error.message });
  }
};

exports.getFeaturedNews = async (req, res) => {
  try {
    const news = store
      .getAll('news')
      .filter((item) => item.isActive && item.featured)
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, 5);

    res.json(news);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch featured news', message: error.message });
  }
};

exports.getNewsById = async (req, res) => {
  try {
    const news = store.findById('news', req.params.id);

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

    const news = store.createItem('news', {
      title,
      content,
      excerp,
      imageUrl,
      imagePath,
      featured: featured === true || featured === 'true',
      publishedAt: publishedAt ? new Date(publishedAt).toISOString() : new Date().toISOString(),
      isActive: true
    });

    res.status(201).json(news);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create news', message: error.message });
  }
};

exports.updateNews = async (req, res) => {
  try {
    const news = store.findById('news', req.params.id);

    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }

    const { title, content, excerp, featured, publishedAt, isActive } = req.body;
    const updates = {};

    if (req.file) {
      if (news.imagePath && fs.existsSync(news.imagePath)) {
        fs.unlinkSync(news.imagePath);
      }
      updates.imagePath = req.file.path;
      updates.imageUrl = `/uploads/${req.file.filename}`;
    }

    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;
    if (excerp !== undefined) updates.excerp = excerp;
    if (featured !== undefined) updates.featured = featured === true || featured === 'true';
    if (publishedAt !== undefined) updates.publishedAt = new Date(publishedAt).toISOString();
    if (isActive !== undefined) updates.isActive = isActive === true || isActive === 'true';

    const updatedNews = store.updateItem('news', req.params.id, updates);
    res.json(updatedNews);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update news', message: error.message });
  }
};

exports.deleteNews = async (req, res) => {
  try {
    const news = store.findById('news', req.params.id);

    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }

    if (news.imagePath && fs.existsSync(news.imagePath)) {
      fs.unlinkSync(news.imagePath);
    }

    store.deleteItem('news', req.params.id);
    res.json({ message: 'News deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete news', message: error.message });
  }
};
