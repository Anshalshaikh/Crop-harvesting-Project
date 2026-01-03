import { useEffect, useState } from "react";
import { getCrops } from "../services/api";
import { Link } from "react-router-dom";

export default function IdentifyCrop() {
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    getCrops().then(res => setCrops(res.data));
  }, []);

  return (
    <div>
      <h2>Select a Crop</h2>
      {crops.map(crop => (
        <div key={crop._id}>
          <Link to={`/crop/${crop.name}`}>{crop.name}</Link>
        </div>
      ))}
    </div>
  );
}
