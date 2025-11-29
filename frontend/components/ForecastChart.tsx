// components/ForecastChart.tsx
import React from "react";
import { View, Text, Dimensions, StyleSheet } from "react-native";
import { LineChart } from "react-native-chart-kit";

type ForecastItem = { hour: string; aqi: number };

type Props = { forecast: ForecastItem[] };

const screenWidth = Dimensions.get("window").width - 32;

const ForecastChart: React.FC<Props> = ({ forecast }) => {
  const labels = forecast.map((f) => (f.hour ? String(f.hour) : ""));
  const dataPoints = forecast.map((f) => Number(f.aqi ?? 0));

  // reduce label clutter: show every nth label if too many
  const maxLabels = 8;
  const step = labels.length > maxLabels ? Math.ceil(labels.length / maxLabels) : 1;
  const displayLabels = labels.map((l, idx) => (idx % step === 0 ? l : ""));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>24-Hour Forecast</Text>

      <LineChart
        data={{ labels: displayLabels, datasets: [{ data: dataPoints }] }}
        width={screenWidth}
        height={260}
        chartConfig={{
          backgroundGradientFrom: "#ffffff",
          backgroundGradientTo: "#ffffff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(46,139,255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0,0,0, ${opacity})`,
        }}
        withDots={false}
        style={{ borderRadius: 12 }}
      />
    </View>
  );
};

export default ForecastChart;

const styles = StyleSheet.create({
  container: { marginTop: 20, width: "100%", alignItems: "center" },
  title: { fontWeight: "700", marginBottom: 8 },
});
