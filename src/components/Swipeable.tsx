import React from "react";
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

type Props = {
  name: string;
  onSwipe: () => void;
};

export default function Swipeable({ name, onSwipe }: Props) {
  const handleScroll = (event: any) => {
    const x = event.nativeEvent.contentOffset.x;

    if (x > 120) {
      onSwipe();
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <TouchableOpacity style={styles.item}>
          <Text style={styles.text}>{name}</Text>
        </TouchableOpacity>

        <View style={styles.hidden} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  item: {
    width: 300,
    padding: 16,
    backgroundColor: "#1f1f1f",
    borderRadius: 10,
  },
  text: {
    color: "white",
    fontSize: 16,
  },
  hidden: {
    width: 300,
  },
});