import api from "./axios";

import type {
  Country,
  State,
  District,
  Tehsil,
  Village,
} from "../types/location.types";

export const getCountries = async (): Promise<Country[]> => {
  const response = await api.get("/locations/countries");

  return response.data;
};

export const getStates = async (countryId: number): Promise<State[]> => {
  const response = await api.get(`/locations/states/${countryId}`);

  return response.data;
};

export const getDistricts = async (stateId: number): Promise<District[]> => {
  const response = await api.get(`/locations/districts/${stateId}`);

  return response.data;
};

export const getTehsils = async (districtId: number): Promise<Tehsil[]> => {
  const response = await api.get(`/locations/tehsils/${districtId}`);

  return response.data;
};

export const getVillages = async (tehsilId: number): Promise<Village[]> => {
  const response = await api.get(`/locations/villages/${tehsilId}`);

  return response.data;
};
