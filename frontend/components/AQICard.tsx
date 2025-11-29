// components/AQICard.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  data: {
    current_aqi?: number | null;
    dominant_pollutant?: string | null;
    // allow other fields
    [k: string]: any;
  };
  city: string;
};

const aqiCategory = (aqi?: number | null) => {
  if (aqi == null) return { label: "Unknown", color: "#999" };
  if (aqi <= 50) return { label: "Good", color: "#2ecc71" };
  if (aqi <= 100) return { label: "Moderate", color: "#f1c40f" };
  if (aqi <= 200) return { label: "Unhealthy", color: "#e67e22" };
  if (aqi <= 300) return { label: "Very Unhealthy", color: "#e74c3c" };
  return { label: "Hazardous", color: "#8e44ad" };
};

const AQICard: React.FC<Props> = ({ data, city }) => {
  const aqi = data?.current_aqi ?? null;
  const dom = data?.dominant_pollutant ?? data?.dominentpol ?? "—";
  const cat = aqiCategory(aqi === null ? undefined : Number(aqi));

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{city}</Text>

      <View style={styles.row}>
        <View style={[styles.badge, { backgroundColor: cat.color }]}>
          <Text style={styles.aqiValue}>{aqi ?? "N/A"}</Text>
          <Text style={styles.aqiLabel}>{cat.label}</Text>
        </View>

        <View style={{ marginLeft: 16, flex: 1 }}>
          <Text style={styles.label}>Dominant pollutant</Text>
          <Text style={styles.value}>{dom}</Text>
        </View>
      </View>
    </View>
  );
};

export default AQICard;

const styles = StyleSheet.create({
  card: {
    marginTop: 18,
    width: "100%",
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  city: { fontSize: 18, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center", marginTop: 12 },
  badge: {
    width: 110,
    height: 110,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  aqiValue: { fontSize: 26, fontWeight: "800", color: "#fff" },
  aqiLabel: { color: "#fff", marginTop: 6 },
  label: { color: "#666", fontWeight: "600" },
  value: { marginTop: 6, fontSize: 16 },
});
