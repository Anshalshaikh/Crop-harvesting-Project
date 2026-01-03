import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCrop } from "../services/api";

export default function CropDetails() {
  const { name } = useParams();
  const [crop, setCrop] = useState(null);

  useEffect(() => {
    getCrop(name).then(res => setCrop(res.data));
  }, [name]);

  if (!crop) return <p>Loading...</p>;

  return (
    <div>
      <h2>{crop.name}</h2>
      <p>Soil: {crop.soilType.join(", ")}</p>
      <p>Season: {crop.season}</p>
      <p>Water: {crop.waterRequirement}</p>
      <p>Fertilizers: {crop.fertilizers.join(", ")}</p>
    </div>
  );
}
