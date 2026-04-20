import React, { useState } from "react";
import { View, Image, StyleSheet, StyleProp, ImageStyle } from "react-native";

type Props = {
  source: any;
  style?: StyleProp<ImageStyle>;
};

export default function LazyImage({ source, style }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {!loaded && (
        <Image
          source={{
            uri: "https://via.placeholder.com/300x200?text=Loading...",
          }}
          style={styles.image}
        />
      )}

      <Image
        source={source}
        style={styles.image}
        onLoad={() => setLoaded(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 200,
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
    position: "absolute",
  },
});