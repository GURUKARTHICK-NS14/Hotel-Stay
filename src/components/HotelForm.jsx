import { useState } from "react";

const empty = { image: "", title: "", description: "", latitude: "", longitude: "", price: "" };

// One form for both Add (no initialData) and Edit (initialData given).
export default function HotelForm({ initialData, onSubmit, submitLabel }) {
  const [values, setValues] = useState(initialData || empty);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  // Read the chosen file as a data URL so it can be previewed and stored in Redux.
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors({ ...errors, image: "Please choose an image file (JPG, PNG, WebP)." });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setValues((v) => ({ ...v, image: reader.result }));
      setErrors((er) => ({ ...er, image: undefined }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const er = {};
    const lat = Number(values.latitude);
    const lng = Number(values.longitude);
    const price = Number(values.price);
    if (!values.image) er.image = "Please upload a hotel image.";
    if (!String(values.title).trim()) er.title = "Enter the hotel title.";
    if (!String(values.description).trim()) er.description = "Enter a description.";
    else if (String(values.description).trim().length < 20) er.description = "Description must be at least 20 characters.";
    if (values.latitude === "" || isNaN(lat)) er.latitude = "Enter a numeric latitude.";
    else if (lat < -90 || lat > 90) er.latitude = "Latitude must be between -90 and 90.";
    if (values.longitude === "" || isNaN(lng)) er.longitude = "Enter a numeric longitude.";
    else if (lng < -180 || lng > 180) er.longitude = "Longitude must be between -180 and 180.";
    if (values.price === "" || isNaN(price)) er.price = "Enter the price per night.";
    else if (price <= 0) er.price = "Price must be greater than 0.";
    return er;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length === 0) {
      onSubmit({
        ...values,
        title: String(values.title).trim(),
        description: String(values.description).trim(),
        latitude: Number(values.latitude),
        longitude: Number(values.longitude),
        price: Number(values.price),
      });
    }
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={values[name]} onChange={handleChange} {...props} />
      {errors[name] && <span className="error" role="alert">{errors[name]}</span>}
    </div>
  );

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="image">Hotel image</label>
        <input id="image" type="file" accept="image/*" onChange={handleImage} />
        {values.image && <img className="preview" src={values.image} alt="Selected hotel preview" />}
        {errors.image && <span className="error" role="alert">{errors.image}</span>}
      </div>
      {field("title", "Title", { type: "text" })}
      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows="4" value={values.description} onChange={handleChange} />
        {errors.description && <span className="error" role="alert">{errors.description}</span>}
      </div>
      <div className="row">
        {field("latitude", "Latitude", { type: "number", step: "any" })}
        {field("longitude", "Longitude", { type: "number", step: "any" })}
      </div>
      {field("price", "Price per night (₹)", { type: "number", min: "0", step: "any" })}
      <button type="submit" className="btn btn-primary">{submitLabel}</button>
    </form>
  );
}
