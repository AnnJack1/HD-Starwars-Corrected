import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Details() {
  const { url } = useLocalSearchParams();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (url) {
      fetch(url as string)
        .then((res) => res.json())
        .then((result) => setData(result.result.properties));
    }
  }, [url]);

  if (!data) {
    return <Text style={styles.loading}>Loading...</Text>;
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{data.name}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Climate</Text>
        <Text style={styles.value}>{data.climate}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Terrain</Text>
        <Text style={styles.value}>{data.terrain}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Population</Text>
        <Text style={styles.value}>{data.population}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Gravity</Text>
        <Text style={styles.value}>{data.gravity}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Diameter</Text>
        <Text style={styles.value}>{data.diameter}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Rotation Period</Text>
        <Text style={styles.value}>{data.rotation_period}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Orbital Period</Text>
        <Text style={styles.value}>{data.orbital_period}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Surface Water</Text>
        <Text style={styles.value}>{data.surface_water}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFE81F",
    marginBottom: 24,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: "#161616",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#FFE81F",
  },
  label: {
    color: "#9a9a9a",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  value: {
    color: "white",
    fontSize: 18,
    marginTop: 6,
  },
  loading: {
    padding: 20,
    fontSize: 18,
    color: "white",
  },
});