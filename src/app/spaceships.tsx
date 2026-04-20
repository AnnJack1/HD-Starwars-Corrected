import React, { useEffect, useState } from "react";
import {
  ScrollView,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Swipeable from "../components/Swipeable";
import LazyImage from "../components/LazyImage";

export default function Spaceships() {
  const [ships, setShips] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");

  useEffect(() => {
    fetch("https://www.swapi.tech/api/starships")
      .then((response) => response.json())
      .then((data) => setShips(data.results || []));
  }, []);

  return (
    <View style={styles.container}>
      <LazyImage
        source={{
          uri: "https://images.unsplash.com/photo-1517976547714-720226b864c1",
        }}
        style={{ width: "100%", height: 200 }}
      />

      <TextInput
        style={styles.input}
        placeholder="Search spaceships"
        value={searchText}
        onChangeText={setSearchText}
      />

      <ScrollView>
        {ships.map((item: any) => (
          <Swipeable
            key={item.uid}
            name={item.name}
            onSwipe={() => {
              setSelectedItem(item.name);
              setModalVisible(true);
            }}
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
  container: { flex: 1, padding: 16 },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginVertical: 16,
    borderRadius: 8,
  },

  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalBox: {
    backgroundColor: "white",
    padding: 24,
    borderRadius: 12,
    width: "80%",
    alignItems: "center",
  },

  modalText: {
    fontSize: 18,
    marginBottom: 20,
  },

  closeButton: {
    backgroundColor: "black",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  closeText: {
    color: "white",
  },
});