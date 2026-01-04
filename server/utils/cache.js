// Simple in-memory cache with TTL support

class Cache {
  constructor() {
    this.store = new Map();
    this.cleanupInterval = setInterval(() => this.cleanup(), 60000); // Cleanup every minute
  }

  /**
   * Get a cached value
   * @param {string} key - Cache key
   * @returns {*} Cached value or undefined
   */
  get(key) {
    const entry = this.store.get(key);
    if (!entry) return undefined;

    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }

    return entry.value;
  }

  /**
   * Set a cached value
   * @param {string} key - Cache key
   * @param {*} value - Value to cache
   * @param {number} ttlSeconds - Time to live in seconds
   */
  set(key, value, ttlSeconds) {
    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000,
    });
  }

  /**
   * Check if a key exists and is not expired
   * @param {string} key - Cache key
   * @returns {boolean}
   */
  has(key) {
    return this.get(key) !== undefined;
  }

  /**
   * Delete a cached value
   * @param {string} key - Cache key
   */
  delete(key) {
    this.store.delete(key);
  }

  /**
   * Clear all cached values
   */
  clear() {
    this.store.clear();
  }

  /**
   * Remove expired entries
   */
  cleanup() {
    const now = Date.now();
    for (const [key, entry] of this.store.entries()) {
      if (now > entry.expiresAt) {
        this.store.delete(key);
      }
    }
  }

  /**
   * Get cache stats
   */
  stats() {
    return {
      size: this.store.size,
      keys: Array.from(this.store.keys()),
    };
  }
}

// Create cache instances for different purposes
export const airQualityCache = new Cache();
export const placesCache = new Cache();
export const directionsCache = new Cache();

// Cache TTL constants (in seconds)
export const CACHE_TTL = {
  AIR_QUALITY: 5 * 60, // 5 minutes - AQI updates slowly
  PLACES: 30 * 60, // 30 minutes - place suggestions rarely change
  DIRECTIONS: 10 * 60, // 10 minutes - directions can change due to traffic
};

/**
 * Generate cache key from parameters
 */
export function generateCacheKey(...args) {
  return args.map((arg) => (typeof arg === 'object' ? JSON.stringify(arg) : String(arg))).join(':');
}
