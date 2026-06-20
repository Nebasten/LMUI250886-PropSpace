const mongoose = require('mongoose');

// property listing schema, linked to whichever user created it
const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    // we split location into city + country so filtering by city is easy
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    country: {
      type: String,
      default: '',
      trim: true,
    },
    type: {
      type: String,
      // matches the categories shown in the UI (House, Apartment, Studio, Land)
      enum: ['House', 'Apartment', 'Studio', 'Land'],
      default: 'Apartment',
    },
    images: {
      type: [String], // array of image URLs
      default: [],
    },
    bedrooms: {
      type: Number,
      default: 0,
    },
    bathrooms: {
      type: Number,
      default: 0,
    },
    area: {
      // area in square meters, optional
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// helpful index for filtering by city + price together
propertySchema.index({ city: 1, price: 1 });

module.exports = mongoose.model('Property', propertySchema);
