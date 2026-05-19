const store = require('../data/store');

exports.getVideos = async (req, res) => {
  try {
    const videos = store
      .getAll('videos')
      .filter((video) => video.isActive)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch videos', message: error.message });
  }
};

exports.getVideoById = async (req, res) => {
  try {
    const video = store.findById('videos', req.params.id);

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    res.json(video);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch video', message: error.message });
  }
};

exports.createVideo = async (req, res) => {
  try {
    const { title, description, videoUrl, type, order, thumbnailUrl } = req.body;

    const video = store.createItem('videos', {
      title,
      description,
      videoUrl,
      type: type || 'youtube',
      order: order !== undefined ? Number(order) : 0,
      thumbnailUrl,
      isActive: true
    });

    res.status(201).json(video);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create video', message: error.message });
  }
};

exports.updateVideo = async (req, res) => {
  try {
    const video = store.findById('videos', req.params.id);

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    const { title, description, videoUrl, type, order, thumbnailUrl, isActive } = req.body;
    const updates = {};

    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (videoUrl !== undefined) updates.videoUrl = videoUrl;
    if (type !== undefined) updates.type = type;
    if (order !== undefined) updates.order = Number(order);
    if (thumbnailUrl !== undefined) updates.thumbnailUrl = thumbnailUrl;
    if (isActive !== undefined) updates.isActive = isActive === true || isActive === 'true';

    const updatedVideo = store.updateItem('videos', req.params.id, updates);
    res.json(updatedVideo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update video', message: error.message });
  }
};

exports.deleteVideo = async (req, res) => {
  try {
    const video = store.findById('videos', req.params.id);

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    store.deleteItem('videos', req.params.id);
    res.json({ message: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete video', message: error.message });
  }
};
