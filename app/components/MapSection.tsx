"use client";

import React, { useMemo, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";

// --- Configuration ---
const CENTER_LAT = 47.45; 
const CENTER_LON = 19.35; 

// Scaled down so the map is smaller and fits perfectly in the frame
const SCALE_X = 5.5;  
const SCALE_Y = 8.5;  

const LOCATIONS = [
  { label: "Budapest", lat: 47.4979, lon: 19.0402, align: "left" },
  { label: "Budaörs", lat: 47.4618, lon: 18.9535, align: "left" },
  { label: "Érd", lat: 47.3838, lon: 18.9136, align: "left" },
  { label: "Szentendre", lat: 47.6667, lon: 19.0760, align: "left" },
  { label: "Vác", lat: 47.7755, lon: 19.1350, align: "left" },
  { label: "Dunakeszi", lat: 47.6334, lon: 19.1402, align: "right" },
  { label: "Gödöllő", lat: 47.5946, lon: 19.3473, align: "right" },
  { label: "Vecsés", lat: 47.4150, lon: 19.2619, align: "right" },
  { label: "Szigetszentmiklós", lat: 47.3458, lon: 19.0436, align: "left" },
  { label: "Cegléd", lat: 47.1738, lon: 19.7995, align: "right" },
];

function calcPos(lat: number, lon: number) {
  const x = (lon - CENTER_LON) * SCALE_X;
  const y = (lat - CENTER_LAT) * SCALE_Y;
  return new THREE.Vector3(x, y, 0);
}

// --- Components ---
function RegionBorders({ query, color, opacity, lineWidth, delay }: { query: string; color: string; opacity: number; lineWidth: number; delay: number }) {
  const [borders, setBorders] = useState<THREE.Vector3[][]>([]);

  useEffect(() => {
    let isActive = true;
    
    // The "delay" safely prevents the free API from blocking your IP address
    const timer = setTimeout(() => {
      fetch(`https://nominatim.openstreetmap.org/search?${query}&polygon_geojson=1&format=json`)
        .then((res) => res.json())
        .then((data) => {
          if (!isActive || !data || data.length === 0) return;
          const boundary = data.find((d: any) => d.class === "boundary" && d.type === "administrative") || data[0];
          if (!boundary || !boundary.geojson) return;

          const coords = boundary.geojson.type === "Polygon" ? [boundary.geojson.coordinates] : boundary.geojson.coordinates;
          const lines: THREE.Vector3[][] = [];

          coords.forEach((polygon: number[][][]) => {
            polygon.forEach((ring: number[][]) => {
              lines.push(ring.map(([lon, lat]) => calcPos(lat, lon)));
            });
          });
          setBorders(lines);
        })
        .catch((err) => console.error("Map border load error:", err));
    }, delay);

    return () => { isActive = false; clearTimeout(timer); };
  }, [query, delay]);

  return (
    <group>
      {borders.map((line, i) => (
        <Line key={i} points={line} color={color} lineWidth={lineWidth} transparent opacity={opacity} />
      ))}
    </group>
  );
}

function Marker({
  lat,
  lon,
  label,
  align,
  isMobile
}: {
  lat: number;
  lon: number;
  label: string;
  align: string;
  isMobile: boolean;
}) {
  const position = useMemo(() => calcPos(lat, lon), [lat, lon]);
  const isLeft = align === "left";
  
  const xOffset = isLeft ? "-100%" : "0%";
  const paddingStr = isLeft ? `0 ${isMobile ? 8 : 12}px 0 0` : `0 0 0 ${isMobile ? 8 : 12}px`;

  return (
    <group position={position}>
      <mesh>
        <circleGeometry args={[isMobile ? 0.04 : 0.05, 32]} />
        <meshBasicMaterial color="#ffd700" toneMapped={false} />
      </mesh>
      <Html position={[0, 0, 0]} center={false} style={{ pointerEvents: 'none' }}>
        <div 
          className={`map-marker-label${isMobile ? " is-mobile" : ""}`}
          style={{ 
            transform: `translate(${xOffset}, -50%)`,
            padding: paddingStr,
            color: 'var(--gold-on-navy)', 
            fontFamily: 'var(--font-playfair), "Playfair Display", serif',
            fontSize: isMobile ? '9px' : '15px',
            whiteSpace: 'nowrap',
            textShadow: '0px 2px 8px transparent'
          }}
        >
          {label}
        </div>
      </Html>
    </group>
  );
}

export default function MapSection({ className = "" }: { className?: string }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 900px)");
    const update = () => setIsMobile(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <section 
      className={`map-section-premium relative overflow-hidden rounded-[36px] bg-[#050505] w-full ${className}`} 
      style={{ border: '1px solid var(--border)',borderRadius: '40px', }}
    >
      {/* 3D Map Canvas */}
      <Canvas camera={{ position: [0, 0, isMobile ? 20.5 : 16], fov: isMobile ? 46 : 35 }}>
        
        {/* Pest County Outline - Fetches instantly */}
        <RegionBorders query="county=Pest&country=Hungary" color="#a3821a" opacity={0.4} lineWidth={isMobile ? 1.1 : 1.5} delay={0} />
        
        {/* Budapest Outline - Waits 1.5 seconds to fetch so the API doesn't block it */}
        <RegionBorders query="city=Budapest&country=Hungary" color="#ffd700" opacity={0.8} lineWidth={isMobile ? 1.5 : 2} delay={1500} />

        {/* City Markers */}
        {LOCATIONS.map((loc, i) => (
          <Marker key={i} lat={loc.lat} lon={loc.lon} label={loc.label} align={loc.align} isMobile={isMobile} />
        ))}
      </Canvas>
    </section>
  );
}
