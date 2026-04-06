import axios from "axios";

const dummyApi = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

export const fetchUsers = async () => {
  const { data } = await dummyApi.get("/users?limit=100");
  return data.users;
};

export default dummyApi;
