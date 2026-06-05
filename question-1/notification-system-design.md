In the `question-1` folder, I implemented the solution in `script.js`.

My approach is to assign a priority weight to each notification type. Placement notifications have the highest priority, followed by Result notifications and then Event notifications. Along with priority, I also consider the recency of the notification because newer notifications should be given preference over older ones.

For each notification, I calculate a score based on both its priority and timestamp. After calculating the score, I sort all notifications in descending order and display the top N notifications based on the user's choice (10, 15, 20, etc.).

If new notifications keep arriving, sorting the entire list again and again is not an efficient solution. A better approach is to maintain only the top N notifications and update the list whenever a new notification arrives. For large-scale systems with a large number of notifications, a Min Heap (Priority Queue) can be used to efficiently maintain the top N notifications, reducing the update time complexity to O(log N) per notification.