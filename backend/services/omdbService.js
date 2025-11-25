const axios = require('axios');
const cache = require('../cache/cache');

const OMDB_BASE = 'https://www.omdbapi.com/';

function buildUrl(params) {
  const q = new URLSearchParams({ apikey: process.env.OMDB_API_KEY, ...params }).toString();
  return `${OMDB_BASE}?${q}`;
}

/**
 * Generic call with caching. params = { s, page } or { i, plot }
 */
async function callOmdb(params) {
  const url = buildUrl(params);
  if (cache.has(url)) {
    return { fromCache: true, data: cache.get(url) };
  }

  const resp = await axios.get(url, { timeout: 7000 });
  cache.set(url, resp.data);
  return { fromCache: false, data: resp.data };
}

module.exports = { callOmdb };
