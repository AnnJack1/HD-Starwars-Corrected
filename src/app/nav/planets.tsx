import NetInfo from "@react-native-community/netinfo";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import LazyImage from "../../components/LazyImage";
import Swipeable from "../../components/Swipeable";

export default function Planets() {
  const [planets, setPlanets] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");
  const [isConnected, setIsConnected] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected ?? false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    fetch("https://www.swapi.tech/api/planets")
      .then((response) => response.json())
      .then((data) => setPlanets(data.results));
  }, []);

  const filteredPlanets = planets.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {!isConnected && (
        <Text style={styles.offlineText}>
          It looks like your internet is taking a break. Please check your connection.
        </Text>
      )}

      <LazyImage
        source={{
          uri: "https://bigthink.com/wp-content/uploads/2021/11/https___blogs-images.forbes.com_startswithabang_files_2019_03_NASA-Dana-Berry-e1711556875766.jpg"
        }}
        style={{ width: "100%", height: 200 }}
      />

      <TextInput
        style={styles.input}
        placeholder="Search planets"
        placeholderTextColor="#888"
        value={searchText}
        onChangeText={setSearchText}
      />

      <ScrollView contentContainerStyle={{ backgroundColor: "#0d0d0d" }}>
        {filteredPlanets.map((item) => (
          <Swipeable
            key={item.uid}
            name={item.name}
            onPress={() => router.push(`/details?url=${item.url}`)}
            onSwipe={() => router.push(`/details?url=${item.url}`)}
          />
        ))}
      </ScrollView>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>{selectedItem}</Text>

            <Pressable
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#0d0d0d",
  },

  offlineText: {
    color: "white",
    backgroundColor: "red",
    textAlign: "center",
    padding: 10,
    fontWeight: "bold",
    fontSize: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: "#2a2a2a",
    backgroundColor: "#161616",
    color: "white",
    padding: 12,
    marginVertical: 16,
    borderRadius: 10,
  },

  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalBox: {
    backgroundColor: "#161616",
    padding: 24,
    borderRadius: 12,
    width: "80%",
    alignItems: "center",
  },

  modalText: {
    fontSize: 18,
    marginBottom: 20,
    color: "white",
  },

  closeButton: {
    backgroundColor: "#FFE81F",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  closeText: {
    color: "black",
    fontWeight: "bold",
  },
});