const mongoose = require('mongoose');

// tracks which properties a user has favorited/saved
// using a separate collection instead of an array on User keeps things simple
// to query in both directions (user's favorites, and "is this property favorited")
const favoriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// stop the same user from favoriting the same property twice
favoriteSchema.index({ user: 1, property: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
