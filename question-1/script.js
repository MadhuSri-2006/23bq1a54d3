const API_URL = "http://4.224.186.213/evaluation-service/notifications";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtYWRodXNyaXNvbXVAZ21haWwuY29tIiwiZXhwIjoxNzgwNjM4MDk3LCJpYXQiOjE3ODA2MzcxOTcsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJjMzE5MGQ5NC00NjgyLTRhNjAtOGY5OS0xMGI2YjU1MjU4YTMiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJtYWRodSBzcmkgc29tdSIsInN1YiI6IjkyMGM4YzBmLTA0MTEtNGM0OS04NTUyLTA0YjBiYzFmZTkwNyJ9LCJlbWFpbCI6Im1hZGh1c3Jpc29tdUBnbWFpbC5jb20iLCJuYW1lIjoibWFkaHUgc3JpIHNvbXUiLCJyb2xsTm8iOiIyM2JxMWE1NGQzIiwiYWNjZXNzQ29kZSI6IlFRZEVZeSIsImNsaWVudElEIjoiOTIwYzhjMGYtMDQxMS00YzQ5LTg1NTItMDRiMGJjMWZlOTA3IiwiY2xpZW50U2VjcmV0IjoiTUNOdFJSS3RLeFB4UWRoZyJ9.iquxKXN43G_EpvzlQ7IlbGx_Q3WwOcQS-OKV2IWU-D8";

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