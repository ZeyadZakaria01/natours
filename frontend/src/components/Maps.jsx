import { useRef, useEffect } from 'react';
import * as maptilersdk from '@maptiler/sdk';
import '@maptiler/sdk/dist/maptiler-sdk.css';
import './../styles/maps.css';
import config from './../config';

function Maps({ locations }) {
    const mapContainer = useRef(null);
    const map = useRef(null);

    // Maptiler API Key
    maptilersdk.config.apiKey = config.maptiler.apiKey;

    useEffect(() => {
        if (map.current) return; // Prevents re-initialization of the map

        // Initialize the map
        map.current = new maptilersdk.Map({
            container: mapContainer.current,
            style: maptilersdk.MapStyle.STREETS,
            center: locations[0]?.coordinates || [0, 0],
            zoom: 5,
        });

        // Add markers for each location
        const bounds = new maptilersdk.LngLatBounds();

        locations.forEach((location) => {
            new maptilersdk.Marker({ color: '#22C55E' })
                .setLngLat(location.coordinates)
                .setPopup(
                    new maptilersdk.Popup().setHTML(
                        `<strong>Day ${location.day}: ${
                            location.description
                        }</strong><br>${location.address || ''}`
                    )
                ) // Optional popup with description and address
                .addTo(map.current);

            // Extend bounds to include each marker's coordinates
            bounds.extend(location.coordinates);
        });

        // Fit map to bounds with padding and maximum zoom level
        map.current.fitBounds(bounds, { padding: 50, maxZoom: 15 });
    }, [locations]);

    return (
        <>
            <div className="grid py-4 border-y border-gray-200 mb-8">
                <h2 className="max-w-2xl mx-auto text-2xl font-semibold tracking-tight xl:text-3xl mb-5">
                    Explore the Tour Locations on the Interactive Map
                </h2>
            </div>
            <div className="map-wrap">
                <div ref={mapContainer} className="map" />
            </div>
        </>
    );
}

export default Maps;
