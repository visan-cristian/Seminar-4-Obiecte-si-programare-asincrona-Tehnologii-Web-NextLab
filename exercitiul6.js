async function getCountryBounds(country) {
  if (country === "Romania") {
    return {
      minLatitude: 43.6,
      maxLatitude: 48.3,
      minLongitude: 20.3,
      maxLongitude: 29.7,
    };
  } else {
    throw new Error("Bounding box-ul pentru această tara nu este definit!");
  }
}

async function getAllPlanes() {
  return [
    {
      icao24: "abc123",
      callsign: "RYR101",
      latitude: 44.5,
      longitude: 26.0,
      altitude: 10000,
    },
    {
      icao24: "def456",
      callsign: "LOT202",
      latitude: 46.0,
      longitude: 24.5,
      altitude: 12000,
    },
    {
      icao24: "ghi789",
      callsign: "AFR303",
      latitude: 50.0,
      longitude: 30.0,
      altitude: 9000,
    },
    {
      icao24: "jkl012",
      callsign: "DLH404",
      latitude: 45.2,
      longitude: 27.1,
      altitude: 11000,
    },
  ];
}

async function getPlanesAbove(country) {
  const bounds = await getCountryBounds(country);
  const planes = await getAllPlanes();

  const planesAbove = planes.filter(
    (p) =>
      p.latitude >= bounds.minLatitude &&
      p.latitude <= bounds.maxLatitude &&
      p.longitude >= bounds.minLongitude &&
      p.longitude <= bounds.maxLongitude
  );

  console.log(`Avioane deasupra ${country}: ${planesAbove.length}`);
  return planesAbove;
}

(async () => {
  try {
    const planesAboveRomania = await getPlanesAbove("Romania");
    console.log("Detalii avioane (primele 5):");
    console.log(planesAboveRomania.slice(0, 5));
  } catch (err) {
    console.error("Eroare:", err.message);
  }
})();
