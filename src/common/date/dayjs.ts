// dayjsConfig.js
import dayjs from "dayjs"; // Import from the dayjs package
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

// Load plugins
dayjs.extend(utc);
dayjs.extend(timezone);

// Set the default timezone to Mongolia (Ulaanbaatar)
dayjs.tz.setDefault("Asia/Ulaanbaatar");
// Set global current time to now in Mongolia timezone

export default dayjs;
