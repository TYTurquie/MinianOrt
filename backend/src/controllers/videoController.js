const { Video } = require('../models');
const fs = require('fs');

exports.getVideos = async (req, res) => {
  try {
    const videos = await Video.findAll({
      where: { isActive: true },
      order: [['order', 'ASC']]
    });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch videos', message: error.message });
  }
};

exports.getVideoById = async (req, res) => {
  try {
    const video = await Video.findByPk(req.params.id);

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

    const video = await Video.create({
      title,
      description,
      videoUrl,
      type: type || 'youtube',
      order: order || 0,
      thumbnailUrl
    });

    res.status(201).json(video);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create video', message: error.message });
  }
};

exports.updateVideo = async (req, res) => {
  try {
    const video = await Video.findByPk(req.params.id);

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    const { title, description, videoUrl, type, order, thumbnailUrl, isActive } = req.body;

    video.title = title || video.title;
    video.description = description || video.description;
    video.videoUrl = videoUrl || video.videoUrl;
    if (type) video.type = type;
    if (order !== undefined) video.order = order;
    if (thumbnailUrl) video.thumbnailUrl = thumbnailUrl;
    if (isActive !== undefined) video.isActive = isActive;

    await video.save();
    res.json(video);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update video', message: error.message });
  }
};

exports.deleteVideo = async (req, res) => {
  try {
    const video = await Video.findByPk(req.params.id);

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    await video.destroy();
    res.json({ message: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete video', message: error.message });
  }
};
