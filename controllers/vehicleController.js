const plateService = require("../services/plateService");

exports.showHome = (req, res) => {
  res.render("index", {
    result: null,
    error: null,
    imagePath: null
  });
};

exports.readPlate = async (req, res) => {
  try {
    if (!req.file) {
      return res.render("index", {
        result: null,
        error: "Please upload an image",
        imagePath: null
      });
    }

    const imagePath = `/uploads/${req.file.filename}`;
    const fullPath = req.file.path;

    const result = await plateService.extractVehicleNumber(fullPath);

    res.render("index", {
      result,
      error: null,
      imagePath
    });
  } catch (error) {
    res.render("index", {
      result: null,
      error: error.message || "Something went wrong",
      imagePath: req.file ? `/uploads/${req.file.filename}` : null
    });
  }
};