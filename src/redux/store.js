import { createStore } from "redux";
import hotelReducer from "./reducers";

const store = createStore(hotelReducer);
export default store;
