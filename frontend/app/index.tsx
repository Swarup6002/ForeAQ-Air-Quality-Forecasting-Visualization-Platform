import React, { useState } from "react";
import { View, Text, ScrollView, ActivityIndicator, StyleSheet, Alert } from "react-native";
import axios from "axios";

import SearchBar from "../components/SearchBar";
import AQICard from "../components/AQICard";
import ForecastChart from "../components/ForecastChart";

import { BACKEND_BASE } from "../constants";

export default function HomeScreen() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [aqiData, setAqiData] = useState(null);
  const [forecast, setForecast] = useState(null);

  const searchCity = async (name: string) => {
    if (!name) return;

    setLoading(true);
    setCity(name);
    setAqiData(null);
    setForecast(null);

    try {
      const aqiRes = await axios.get(`${BACKEND_BASE}/api/aqi/?city=${name}`);
      const forecastRes = await axios.get(`${BACKEND_BASE}/api/forecast/?city=${name}`);

      setAqiData(aqiRes.data);
      setForecast(forecastRes.data.forecast);
    } catch (err: any) {
      Alert.alert("Error", err?.response?.data?.error || "Backend not responding");
    }

    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>ForeAQ – Air Quality</Text>

      <SearchBar onSearch={searchCity} />

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {aqiData && <AQICard data={aqiData} city={city} />}

      {forecast && <ForecastChart forecast={forecast} />}

      {!loading && !aqiData && (
        <Text style={styles.hint}>Search any city to view AQI & Forecast</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", padding: 16 },
  title: { fontSize: 24, fontWeight: "700", marginTop: 20 },
  hint: { marginTop: 20, color: "#666" },
});
