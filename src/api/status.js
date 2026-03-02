import { request } from "../services/api";

export const updateStatus = async ({ status, id }) => {
  try {
    const data = await request("/session/status", "POST", { status, id });
    console.log(data)
    return data; // return the response to caller
  } catch (error) {
    console.error("Error updating status:", error);
    throw error; // optional: rethrow so caller can handle
  }
};
