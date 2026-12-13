import axios from "axios";

const api_url = "http://localhost:5000/api/products";
export const createproduct = async (product) => {
  const response = await axios.post(`${api_url}`, product);
  return response.data;
}
export const GetAllproduct = async () => {
  const response = await axios.get(api_url);
  return response.data;
}
export const GetAllProductbyid = async (id) => {
  const response = await axios.get(`${api_url}/${id}`);
  return response.data;
}
export const Deleteproduct = async (id) => {
  const response = await axios.delete(`${api_url}/${id}`);
  return response.data;
}
export const UpdateProduct = async (id, product) => {
  const response = await axios.put(`${api_url}/${id}`, product);
  return response.data;
}