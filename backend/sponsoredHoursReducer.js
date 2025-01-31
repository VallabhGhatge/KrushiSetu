const schedule = require("node-schedule");

// Function to reduce sponsored hours
async function reduceSponsoredHours(plotId) {
  try {
    const plot = await Plot.findById(plotId);
    if (!plot) {
      return;
    }

    const newRemainingHours = plot.sponsoredHoursRemaining - 1;
    if (newRemainingHours >= 0) {
      const updatedPlot = await Plot.findByIdAndUpdate(
        plotId,
        { sponsoredHoursRemaining: newRemainingHours },
        { new: true }
      );
      console.log(
        `Updated plot ${updatedPlot._id} with sponsored hours remaining: ${updatedPlot.sponsoredHoursRemaining}`
      );
    } else {
      console.log(`Plot ${plotId} already has 0 sponsored hours remaining`);
    }
  } catch (err) {
    console.error(err);
  }
}

// Function to schedule the reduction of sponsored hours
async function scheduleSponsoredHoursReduction(plotId, startDate, startTime) {
  const date = new Date(`${startDate}T${startTime}:00.000Z`);
  const job = schedule.scheduleJob(date, () => {
    // Run the reduction function every hour
    const intervalId = setInterval(() => {
      reduceSponsoredHours(plotId);
    }, 60 * 60 * 1000); // 1 hour in milliseconds

    // Clear the interval when the sponsored hours reach 0
    Plot.findById(plotId).then((plot) => {
      if (plot.sponsoredHoursRemaining <= 0) {
        clearInterval(intervalId);
      }
    });
  });
}

// Example usage:
const plotId = "your-plot-id";
const startDate = "2024-03-01"; // YYYY-MM-DD
const startTime = "08:00"; // HH:mm

scheduleSponsoredHoursReduction(plotId, startDate, startTime);
