// Action types
export const ADD_HOTEL = "ADD_HOTEL";
export const UPDATE_HOTEL = "UPDATE_HOTEL";
export const DELETE_HOTEL = "DELETE_HOTEL";

// Action creators
export const addHotel = (hotel) => ({ type: ADD_HOTEL, payload: hotel });
export const updateHotel = (hotel) => ({ type: UPDATE_HOTEL, payload: hotel });
export const deleteHotel = (id) => ({ type: DELETE_HOTEL, payload: id });
