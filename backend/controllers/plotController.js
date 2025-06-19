const Plot = require("../models/Plot");

// Save plot data
exports.savePlot = async (req, res) => {
  try {
    const plotData = {
      ...req.body,
      photos: req.files.map((file) => file.path),
    };

    const newPlot = new Plot(plotData);
    await newPlot.save();

    res.status(201).json({ message: "Plot details saved successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save plot details" });
  }
};

// Get all plots with filtering and pagination
exports.getPlots = async (req, res) => {
  const { category, state, tehsil, page, sortby, search } = req.query;
  const limit = 6;
  const intPage = parseInt(page);
  const startIndex = (intPage - 1) * limit;
  const endIndex = intPage * limit;

  try {
    const query = {};
    var sorting;

    if (category) {
      const categories = category.split(",");
      if (categories.length > 0) {
        query.category = { $in: categories };
      }
    }

    if (state) query.state = state;
    if (tehsil) query.taluka = tehsil;
    if (sortby) sorting = sortby;

    if (search) {
      const keyword = search;
      query.$or = [
        { state: { $regex: keyword, $options: "i" } },
        { taluka: { $regex: keyword, $options: "i" } },
        { category: { $regex: keyword, $options: "i" } },
      ];
    }

    const plots = await Plot.find(query)
      .sort(sorting)
      .limit(limit)
      .skip(startIndex);
    const totalPlots = await Plot.countDocuments(query);

    res.status(200).json({
      totalPlots,
      currentPage: intPage,
      totalPages: Math.ceil(totalPlots / limit),
      plots,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Delete a plot by ID
exports.deletePlot = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedPlot = await Plot.findByIdAndDelete(id);
    if (!deletedPlot) {
      return res.status(404).json({ message: "Plot not found" });
    }
    res.status(200).json({ message: "Plot deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
