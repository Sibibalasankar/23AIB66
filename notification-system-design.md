## Notification System Design

### Components

* **NotificationsPage** – Displays notifications, handles filtering and pagination.
* **NotificationFilter** – Filters notifications by type (All, Placement, Result, Event).
* **NotificationCard** – Displays individual notification details.
* **useNotifications** – Custom hook for fetching notifications and managing loading/error states.

### Data Flow

```text
Notification API
      │
      ▼
fetchNotifications()
      │
      ▼
useNotifications()
      │
      ▼
NotificationsPage
      │
      ├── NotificationFilter
      └── NotificationCard
```

### Features

* Fetch notifications from API
* Filter by notification type
* Pagination
* Loading and error handling
* Responsive notification cards
