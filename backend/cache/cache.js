const LRU = require('lru-cache');

const max = Number(process.env.CACHE_MAX) || 500;
const ttl = (Number(process.env.CACHE_TTL_SECONDS) || 3600) * 1000;

const cache = new LRU({ max, ttl });

module.exports = cache;
