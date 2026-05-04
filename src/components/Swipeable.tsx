import React, { useEffect } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type Props = {
  name: string;
  onSwipe: () => void;
  onPress?: () => void;
};

export default function Swipeable({ name, onSwipe, onPress }: Props) {
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 600 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  const handleScroll = (event: any) => {
    const x = event.nativeEvent.contentOffset.x;

    if (x > 120) {
      onSwipe();
    }
  };

  return (
    <Animated.View style={animatedStyle}>
      <View style={styles.container}>
        <ScrollView
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <TouchableOpacity style={styles.item} onPress={onPress}>
            <Text style={styles.text}>{name}</Text>
          </TouchableOpacity>

          <View style={styles.hidden} />
        </ScrollView>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
  },
  item: {
    width: "100%",
    padding: 16,
    backgroundColor: "#161616",
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#FFE81F",
  },
  text: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
  },
  hidden: {
    width: "100%",
  },
});