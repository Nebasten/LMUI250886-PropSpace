const Property = require('../models/Property');
const { createNotification } = require('../utils/notify');




const getProperties = async (req, res, next) => {
  try {
    const { city, minPrice, maxPrice, type } = req.query;

    
    const filter = {};

    if (city) {
      
      filter.city = { $regex: city, $options: 'i' };
    }

    if (type) {
      filter.type = type;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const properties = await Property.find(filter)
      .populate('owner', 'username email phone avatar')
      .sort({ createdAt: -1 }); 

    res.json(properties);
  } catch (err) {
    next(err);
  }
};




const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'owner',
      'username email phone avatar'
    );

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    
    
    const viewerId = req.user ? req.user._id.toString() : null;
    if (viewerId && viewerId !== property.owner._id.toString()) {
      await createNotification({
        user: property.owner._id,
        type: 'property_viewed',
        title: 'Property Viewed',
        text: `Someone viewed your property "${property.title}"`,
        relatedProperty: property._id,
      });
    }

    res.json(property);
  } catch (err) {
    next(err);
  }
};




const getMyListings = async (req, res, next) => {
  try {
    const properties = await Property.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(properties);
  } catch (err) {
    next(err);
  }
};




const createProperty = async (req, res, next) => {
  try {
    const { title, description, price, city, country, type, images, bedrooms, bathrooms, area } =
      req.body;

    
    if (!title || !description || !price || !city) {
      return res.status(400).json({
        message: 'Title, description, price and city are required',
      });
    }

    const property = await Property.create({
      title,
      description,
      price,
      city,
      country,
      type,
      images,
      bedrooms,
      bathrooms,
      area,
      owner: req.user._id,
    });

    res.status(201).json(property);
  } catch (err) {
    next(err);
  }
};




const updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You are not allowed to edit this property' });
    }

    const fields = [
      'title',
      'description',
      'price',
      'city',
      'country',
      'type',
      'images',
      'bedrooms',
      'bathrooms',
      'area',
      'status',
    ];

    
    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        property[field] = req.body[field];
      }
    });

    const updatedProperty = await property.save();
    res.json(updatedProperty);
  } catch (err) {
    next(err);
  }
};




const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You are not allowed to delete this property' });
    }

    await property.deleteOne();
    res.json({ message: 'Property deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getProperties,
  getPropertyById,
  getMyListings,
  createProperty,
  updateProperty,
  deleteProperty,
};
