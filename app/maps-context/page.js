import { getPlaceSummaries } from "@/lib/data";
import { Card, SectionHeading } from "@/components/ui";

export const metadata = {
  title: "Maps & Context | Mathematics Atlas"
};

export default function MapsContextPage() {
  const places = getPlaceSummaries();

  return (
    <div className="container page-section">
      <SectionHeading
        eyebrow="Geography and polity"
        title="Mathematics happens in places, institutions, and political worlds"
        subtitle="This first version keeps the map layer lightweight while already attaching historical polity context to people, publications, and events."
      />
      <div className="map-panel">
        <div className="map-placeholder">
          <span className="map-point map-point-paris">Paris</span>
          <span className="map-point map-point-berlin">Berlin</span>
          <span className="map-point map-point-brunswick">Brunswick</span>
        </div>
        <div className="feature-grid">
          {places.map((place) => (
            <Card key={place.id}>
              <h2>{place.name}</h2>
              <p>{place.summary}</p>
              <p className="muted">Historical polity: {place.polity}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
