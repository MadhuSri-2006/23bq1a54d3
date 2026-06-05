const API_URL = "http://4.224.186.213/evaluation-service/notifications";
const TOKEN = "Add_your_token_here...";

const PRIORITY_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

// Calculate combined score using priority + recency
function calculateScore(notification_api) {
  const priorityWeight = PRIORITY_WEIGHTS[notification_api.Type] || 0;

  const notificationTime = new Date(notification_api.Timestamp).getTime();
  const currentTime = Date.now();

  const ageInHours = (currentTime - notificationTime) / (1000 * 60 * 60);

  return priorityWeight * 100 - ageInHours;
}

// Get Top N notifications
function getTopNotifications(notifications, limit = 10) {
  return notifications
    .map((notification_api) => ({
      ...notification_api,
      score: calculateScore(notification_api),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

// Fetch notifications from API
async function fetchNotifications(limit = 10) {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
  const errorText = await response.text();
  console.log("Status:", response.status);
  console.log("Response:", errorText);
  return;
}

    const data = await response.json();

    const topNotifications = getTopNotifications(
      data.notifications,
      limit
    );

    console.log(`\nTop ${limit} Notifications:\n`);

    topNotifications.forEach((notification_api, index) => {
      console.log(
        `${index + 1}. [${notification_api.Type}] ${notification_api.Message}`
      );
      console.log(`   Time  : ${notification_api.Timestamp}`);
      console.log(`   Score : ${notification_api.score.toFixed(2)}`);
      console.log(`   ID    : ${notification_api.ID}`);
      console.log("-----------------------------------");
    });

    return topNotifications;
  } catch (error) {
    console.error("Error:", error.message);
  }
}

// User can change 10 to 15 or 20
fetchNotifications(10);