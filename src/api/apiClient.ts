import wretch from "wretch";

export const apiClient = wretch().url("http://localhost:3000/").headers({
  "Content-Type": "application/json",
});
