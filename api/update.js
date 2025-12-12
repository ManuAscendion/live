let locations = {};

module.exports = (req, res) => {
  const { driver, lat, lng } = req.query;

  // If admin requests data (no params)
  if (!driver && !lat && !lng) {
    res.status(200).json(locations);
    return;
  }

  // Update location from driver
  if (!driver || !lat || !lng) {
    res.status(400).json({ error: "Missing parameters" });
    return;
  }

  locations[driver] = {
    lat: parseFloat(lat),
    lng: parseFloat(lng),
    t: Date.now()
  };

  res.status(200).json({ success: true });
};
