const cron = require("node-cron");

// Function to reduce sponsored hours
// Sponsored hours reduction function
async function reduceSponsoredHours() {
  try {
    const plots = await Plot.find({ sponsoredHoursRemaining: { $gt: 0 } });
    plots.forEach((plot) => {
      const lastHour = new Date(plot.sponsoredHoursStartedAt).getHours();
      const currentHour = new Date().getHours();
      const minutesSinceLastHour = new Date().getMinutes();

      if (currentHour > lastHour && minutesSinceLastHour === 1) {
        const newRemainingHours = plot.sponsoredHoursRemaining - 1;
        if (newRemainingHours >= 0) {
          Plot.findByIdAndUpdate(
            plot._id,
            { $set: { sponsoredHoursRemaining: newRemainingHours } },
            { new: true },
            (err, updatedPlot) => {
              if (err) {
                console.error(err);
              } else {
                console.log(
                  `Updated plot ${updatedPlot._id} with new sponsored hours remaining: ${newRemainingHours}`
                );
              }
            }
          );
        } else {
          // If sponsored hours remaining is already 0, do nothing
          console.log(
            `Plot ${plot._id} already has 0 sponsored hours remaining`
          );
        }
      }
    });
  } catch (err) {
    console.error(err);
  }
}

// Run the sponsored hours reduction function every minute
setInterval(reduceSponsoredHours, 60000); // 60000 milliseconds = 1 minute

module.exports = { reduceSponsoredHours };
