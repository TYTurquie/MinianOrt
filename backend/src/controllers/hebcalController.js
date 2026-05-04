const { HebcalConfig } = require('../models');
const { fetchHebcalData } = require('../services/hebcalService');

exports.getHebcalConfig = async (req, res) => {
  try {
    let config = await HebcalConfig.findOne();

    if (!config) {
      const currentYear = new Date().getFullYear();
      config = await HebcalConfig.create({
        year: currentYear,
        geonameid: '3435910'
      });
    }

    res.json(config);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch Hebcal config', message: error.message });
  }
};

exports.updateHebcalConfig = async (req, res) => {
  try {
    const { year, geonameid, showMajor, showMinor, showModern, showZmanim, daysInAdvance } = req.body;

    let config = await HebcalConfig.findOne();

    if (!config) {
      config = await HebcalConfig.create({
        year: year || new Date().getFullYear()
      });
    }

    if (year !== undefined) config.year = year;
    if (geonameid) config.geonameid = geonameid;
    if (showMajor !== undefined) config.showMajor = showMajor;
    if (showMinor !== undefined) config.showMinor = showMinor;
    if (showModern !== undefined) config.showModern = showModern;
    if (showZmanim !== undefined) config.showZmanim = showZmanim;
    if (daysInAdvance !== undefined) config.daysInAdvance = daysInAdvance;

    await config.save();
    res.json(config);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update Hebcal config', message: error.message });
  }
};

exports.getHebcalData = async (req, res) => {
  try {
    let config = await HebcalConfig.findOne();

    if (!config) {
      const currentYear = new Date().getFullYear();
      config = await HebcalConfig.create({
        year: currentYear,
        geonameid: '3435910'
      });
    }

    // Check if cache is valid (less than 24 hours old)
    const now = new Date();
    if (config.cachedData && config.lastUpdated) {
      const lastUpdateTime = new Date(config.lastUpdated).getTime();
      const currentTime = now.getTime();
      const timeDifference = currentTime - lastUpdateTime;
      const twentyFourHours = 24 * 60 * 60 * 1000;

      if (timeDifference < twentyFourHours) {
        return res.json(config.cachedData);
      }
    }

    // Fetch fresh data from Hebcal API
    const data = await fetchHebcalData(config);

    // Update cache
    config.cachedData = data;
    config.lastUpdated = now;
    await config.save();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch Hebcal data', message: error.message });
  }
};
