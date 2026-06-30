const BASE_URL = "/evaluation-service/notifications";

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzaWJpLmJfMjNhaWI2NkBrZ2tpdGUuYWMuaW4iLCJleHAiOjE3ODI4MDQyNDUsImlhdCI6MTc4MjgwMzM0NSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjM2ZWUxNTdkLTY4YWItNGQwZC04NDI1LTJmMTYwOTJkNTkyZiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InNpYmkgYiBzIiwic3ViIjoiZWNhYmUzODYtNWFhYi00ZjQyLTlmYzktNzZhMzI0ZWU1NjE0In0sImVtYWlsIjoic2liaS5iXzIzYWliNjZAa2draXRlLmFjLmluIiwibmFtZSI6InNpYmkgYiBzIiwicm9sbE5vIjoiMjNhaWI2NiIsImFjY2Vzc0NvZGUiOiJXak55Q1QiLCJjbGllbnRJRCI6ImVjYWJlMzg2LTVhYWItNGY0Mi05ZmM5LTc2YTMyNGVlNTYxNCIsImNsaWVudFNlY3JldCI6IktCR0dhZ0t3a1lxZEthenAifQ.HopigafokpWXb1CS26gC2b7Wo3mB4Yx1hBvbmcoM4wM";

export async function fetchNotifications() {
  const response = await fetch(BASE_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}