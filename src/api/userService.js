import axios from 'axios';
import { API_URL } from '../utils/constants';

/**
 * Isolated Axios Controller Layer
 * Decouples React presentation layout modules from explicit network configurations.
 */
export const fetchRemoteUsers = () => axios.get(API_URL);

export const postRemoteUser = (userData) => axios.post(API_URL, userData);

export const putRemoteUser = (id, userData) => axios.put(`${API_URL}/${id}`, userData);

export const deleteRemoteUser = (id) => axios.delete(`${API_URL}/${id}`);