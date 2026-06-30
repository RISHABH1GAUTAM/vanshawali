import api from "./axios";

export const updateProfile = async (profileData: {
  full_name: string;
  mobile_number: string;
  gender: string;
  date_of_birth: string;
  village_id: string;
  gotra: string;
  local_address: string;
}) => {
  const token = localStorage.getItem("access_token");

  const response = await api.patch("/api/users/profile", profileData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const getMyProfile = async () => {
  const token = localStorage.getItem("access_token");

  const response = await api.get("/api/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
