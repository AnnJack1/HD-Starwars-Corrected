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
};

export default function Swipeable({ name, onSwipe }: Props) {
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
    </Animated.View>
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