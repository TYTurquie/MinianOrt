const store = require('../data/store');
const { fetchHebcalData } = require('../services/hebcalService');

exports.getHebcalConfig = async (req, res) => {
  try {
    const config = store.getHebcalConfig();
    res.json(config);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch Hebcal config', message: error.message });
  }
};

exports.updateHebcalConfig = async (req, res) => {
  try {
    const { year, geonameid, showMajor, showMinor, showModern, showZmanim, daysInAdvance } = req.body;
    const updates = {};

    if (year !== undefined) updates.year = Number(year);
    if (geonameid !== undefined) updates.geonameid = geonameid;
    if (showMajor !== undefined) updates.showMajor = showMajor === true || showMajor === 'true';
    if (showMinor !== undefined) updates.showMinor = showMinor === true || showMinor === 'true';
    if (showModern !== undefined) updates.showModern = showModern === true || showModern === 'true';
    if (showZmanim !== undefined) updates.showZmanim = showZmanim === true || showZmanim === 'true';
    if (daysInAdvance !== undefined) updates.daysInAdvance = Number(daysInAdvance);

    const config = store.saveHebcalConfig(updates);
    res.json(config);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update Hebcal config', message: error.message });
  }
};

exports.getHebcalData = async (req, res) => {
  try {
    const config = store.getHebcalConfig();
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

    const data = await fetchHebcalData(config);
    store.saveHebcalConfig({ cachedData: data, lastUpdated: now.toISOString() });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch Hebcal data', message: error.message });
  }
};
