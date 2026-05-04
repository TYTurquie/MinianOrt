const axios = require('axios');
const { hebcalApiUrl } = require('../config/env');

const buildHebcalUrl = (config) => {
  const params = new URLSearchParams({
    v: 1,
    cfg: 'json',
    year: config.year || new Date().getFullYear(),
    yt: 'G',
    i: 'off',
    maj: config.showMajor ? 'on' : 'off',
    min: config.showMinor ? 'on' : 'off',
    nx: config.showModern ? 'on' : 'off',
    mf: config.showZmanim ? 'on' : 'off',
    o: 'on',
    s: 'on',
    mm: '0',
    lg: 's',
    d: 'on',
    c: 'on',
    geo: 'geoname',
    geonameid: config.geonameid || '3435910',
    b: config.daysInAdvance || '10',
    td: '',
    M: 'off',
    m: '40',
    ue: 'off'
  });

  return `${hebcalApiUrl}?${params.toString()}`;
};

const fetchHebcalData = async (config) => {
  try {
    const url = buildHebcalUrl(config);
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching Hebcal data:', error.message);
    throw new Error('Failed to fetch Hebcal data');
  }
};

module.exports = {
  buildHebcalUrl,
  fetchHebcalData
};
