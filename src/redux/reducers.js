import { ADD_HOTEL, UPDATE_HOTEL, DELETE_HOTEL } from "./actions";
import hotels from "../data/hotels";

const initialState = { hotels };

// Pure function: (oldState, action) => newState. Never mutate state.
export default function hotelReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_HOTEL:
      return { ...state, hotels: [{ ...action.payload, id: Date.now() }, ...state.hotels] };
    case UPDATE_HOTEL:
      return {
        ...state,
        hotels: state.hotels.map((h) => (h.id === action.payload.id ? action.payload : h)),
      };
    case DELETE_HOTEL:
      return { ...state, hotels: state.hotels.filter((h) => h.id !== action.payload) };
    default:
      return state;
  }
}
