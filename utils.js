const _ = require('lodash');

// Data processing utilities
// TODO: optimize performance
class DataProcessor {
  constructor() {
    this.cache = new Map();
    this.stats = {
      processed: 0,
      errors: 0,
      cacheHits: 0
    };
  }
  
  // Complex data transformation logic
  processUserData(userData) {
    const cacheKey = JSON.stringify(userData);
    
    if (this.cache.has(cacheKey)) {
      this.stats.cacheHits++;
      return this.cache.get(cacheKey);
    }
    
    try {
      const processed = this._transformData(userData);
      this.cache.set(cacheKey, processed);
      this.stats.processed++;
      return processed;
    } catch (error) {
      this.stats.errors++;
      throw new Error(`Data processing failed: ${error.message}`);
    }
  }
  
  _transformData(data) {
    // Simulate complex business logic
    const transformed = _.cloneDeep(data);
    
    // Normalize email
    if (transformed.email) {
      transformed.email = transformed.email.toLowerCase().trim();
    }
    
    // Generate display name
    transformed.displayName = this._generateDisplayName(transformed);
    
    // Calculate user score based on various factors
    transformed.score = this._calculateUserScore(transformed);
    
    // Add metadata
    transformed.metadata = {
      processedAt: new Date().toISOString(),
      version: '1.0.0',
      processor: 'DataProcessor'
    };
    
    return transformed;
  }
  
  _generateDisplayName(user) {
    if (user.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    } else if (user.name) {
      return user.name;
    } else if (user.email) {
      return user.email.split('@')[0];
    }
    return 'Anonymous User';
  }
  
  _calculateUserScore(user) {
    let score = 0;
    // Base calculation logic
    
    // Base score
    score += 10;
    
    // Email verification bonus
    if (user.email && user.emailVerified) {
      score += 20;
    }
    
    // Role-based scoring
    const roleScores = {
      'admin': 50,
      'moderator': 30,
      'user': 10
    };
    score += roleScores[user.role] || 0;
    
    // Activity bonus
    if (user.lastLoginDate) {
      const daysSinceLogin = Math.floor(
        (Date.now() - new Date(user.lastLoginDate).getTime()) / (1000 * 60 * 60 * 24)
      );
      
      if (daysSinceLogin < 7) {
        score += 15;
      } else if (daysSinceLogin < 30) {
        score += 5;
      }
    }
    
    return Math.min(score, 100); // Cap at 100
  }
  
  getStats() {
    return { ...this.stats };
  }
  
  clearCache() {
    this.cache.clear();
  }
}

// Utility functions
function formatDate(date, format = 'YYYY-MM-DD') {
  const d = new Date(date);
  
  switch (format) {
    case 'YYYY-MM-DD':
      return d.toISOString().split('T')[0];
    case 'DD/MM/YYYY':
      return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
    case 'MM-DD-YYYY':
      return `${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}-${d.getFullYear()}`;
    default:
      return d.toISOString();
  }
}

function generateRandomId(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function sanitizeInput(input) {
  if (typeof input !== 'string') {
    return '';
  }
  return input.trim().replace(/[<>"'&]/g, '');
}

module.exports = {
  DataProcessor,
  formatDate,
  generateRandomId,
  validateEmail,
  sanitizeInput
};