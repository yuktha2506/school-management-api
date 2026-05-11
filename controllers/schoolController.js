const Joi = require('joi');
const pool = require('../config/db');
const { calculateDistanceKm } = require('../utils/distanceCalculator');

const coordinateSchema = Joi.number().required();

const addSchoolSchema = Joi.object({
  name: Joi.string().trim().min(1).max(255).required(),
  address: Joi.string().trim().min(1).max(500).required(),
  latitude: coordinateSchema.min(-90).max(90),
  longitude: coordinateSchema.min(-180).max(180)
});

const listSchoolsSchema = Joi.object({
  latitude: coordinateSchema.min(-90).max(90),
  longitude: coordinateSchema.min(-180).max(180)
});

function validate(schema, data) {
  const { error, value } = schema.validate(data, {
    abortEarly: false,
    convert: true,
    stripUnknown: true
  });

  if (error) {
    const validationError = new Error(error.details.map((detail) => detail.message).join(', '));
    validationError.statusCode = 400;
    throw validationError;
  }

  return value;
}

async function addSchool(req, res, next) {
  try {
    const { name, address, latitude, longitude } = validate(addSchoolSchema, req.body);

    await pool.execute(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name, address, latitude, longitude]
    );

    res.status(201).json({
      success: true,
      message: 'School added successfully'
    });
  } catch (error) {
    next(error);
  }
}

async function listSchools(req, res, next) {
  try {
    const { latitude, longitude } = validate(listSchoolsSchema, req.query);
    const [schools] = await pool.execute(
      'SELECT id, name, address, latitude, longitude, created_at, updated_at FROM schools'
    );

    const sortedSchools = schools
      .map((school) => {
        const distanceKm = calculateDistanceKm(
          latitude,
          longitude,
          Number(school.latitude),
          Number(school.longitude)
        );

        return {
          id: school.id,
          name: school.name,
          address: school.address,
          latitude: Number(school.latitude),
          longitude: Number(school.longitude),
          distance: `${distanceKm.toFixed(1)} km`,
          distanceValueKm: Number(distanceKm.toFixed(3))
        };
      })
      .sort((first, second) => first.distanceValueKm - second.distanceValueKm);

    res.status(200).json({
      success: true,
      schools: sortedSchools
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { addSchool, listSchools };
