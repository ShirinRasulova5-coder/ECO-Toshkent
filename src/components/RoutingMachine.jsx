import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";

export default function RoutingMachine({ userCoords, targetCoords }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !userCoords || !targetCoords) return;

    // Marshrut chizgich instansiyasini yaratish
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(userCoords.lat, userCoords.lng), // Boshlanish (Siz turgan joy)
        L.latLng(targetCoords.lat, targetCoords.lng) // Tugash (Eng yaqin punkt)
      ],
      lineOptions: {
        styles: [{ color: "#059669", weight: 5, opacity: 0.8 }] // Chiziq rangi (Yashil)
      },
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false // Google Mapsek yonida qadamlar matnini ko'rsatmaslik uchun
    }).addTo(map);

    // Komponent o'chganda eski chiziqni xaritadan tozalash
    return () => map.removeControl(routingControl);
  }, [map, userCoords, targetCoords]);

  return null;
}