const API_URL = "http://localhost:5000";

export const request = async (endpoint, method = "GET", body = null) => {
  const token = localStorage.getItem("token");

  const headers = {
    Authorization: token ? `Bearer ${token}` : "",
  };

  const options = { method, headers };

  // Handle body
  if (body instanceof FormData) {
    options.body = body;
  } else if (body) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  const res = await fetch(API_URL + endpoint, options);

  const contentType = res.headers.get("content-type");

  // ✅ Read body only once
  let data;
  if (contentType && contentType.includes("application/json")) {
    data = await res.json();
  } else {
    data = await res.text();
  }

  // Handle errors
  if (!res.ok) {
    const errorMessage = data?.message || data || "Request failed";
    throw new Error(errorMessage);
  }

  return data;
};
