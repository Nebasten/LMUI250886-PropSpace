const Favorite = require('../models/Favorite');
const Property = require('../models/Property');




const getFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id })
      .populate({
        path: 'property',
        populate: { path: 'owner', select: 'username avatar' },
      })
      .sort({ createdAt: -1 });

    
    
    const properties = favorites.filter((f) => f.property).map((f) => f.property);

    res.json(properties);
  } catch (err) {
    next(err);
  }
};




const addFavorite = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.propertyId);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    
    
    const favorite = await Favorite.findOneAndUpdate(
      { user: req.user._id, property: req.params.propertyId },
      { user: req.user._id, property: req.params.propertyId },
      { upsert: true, new: true }
    );

    res.status(201).json(favorite);
  } catch (err) {
    next(err);
  }
};




const removeFavorite = async (req, res, next) => {
  try {
    await Favorite.findOneAndDelete({
      user: req.user._id,
      property: req.params.propertyId,
    });

    res.json({ message: 'Removed from favorites' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getFavorites, addFavorite, removeFavorite };
