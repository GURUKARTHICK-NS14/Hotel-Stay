import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import HotelForm from "../components/HotelForm";
import { addHotel, updateHotel } from "../redux/actions";

export default function HotelFormPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const hotel = useSelector((s) => s.hotels.find((h) => String(h.id) === id));
  const isEdit = Boolean(id);

  if (isEdit && !hotel) return <p className="empty">Hotel not found.</p>;

  const handleSubmit = (data) => {
    dispatch(isEdit ? updateHotel({ ...data, id: hotel.id }) : addHotel(data));
    navigate("/");
  };

  return (
    <>
      <Helmet>
        <title>{isEdit ? `Edit ${hotel.title}` : "Add hotel"} | StayList</title>
        <meta name="description" content={isEdit ? `Edit details of ${hotel.title}.` : "Add a new hotel listing."} />
      </Helmet>
      <h1>{isEdit ? "Edit hotel" : "Add hotel"}</h1>
      <HotelForm initialData={hotel} onSubmit={handleSubmit} submitLabel={isEdit ? "Save changes" : "Add hotel"} />
    </>
  );
}
