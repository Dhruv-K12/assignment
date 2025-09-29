import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import React from "react";
import Svg, { Path } from "react-native-svg";
import Animated from "react-native-reanimated";
const HalfStokeCircle = (style: { style: StyleProp<ViewStyle> }) => {
  return (
    <Animated.View {...style}>
      <Svg width={56} height={123} viewBox="0 0 56 123" fill="none">
        <Path
          d="M54.615 114.404C52.8957 120.355 46.6216 123.865 41.0208 121.219C31.9789 116.945 23.9166 110.765 17.4141 103.053C8.48973 92.4681 2.9044 79.475 1.36445 65.7162C-0.17551 51.9574 2.39907 38.051 8.76261 25.7554C13.3992 16.7967 19.8955 8.98628 27.769 2.8199C32.646 -0.999685 39.5409 1.0364 42.5333 6.46034C45.5258 11.8843 43.432 18.6253 38.8573 22.8022C34.7317 26.569 31.2801 31.0531 28.6854 36.0664C24.3612 44.4216 22.6117 53.8715 23.6582 63.221C24.7046 72.5705 28.5 81.3997 34.5644 88.5922C38.2032 92.9078 42.5608 96.5178 47.417 99.2793C52.802 102.341 56.3343 108.453 54.615 114.404Z"
          fill="#232323"
        />
      </Svg>
    </Animated.View>
  );
};

export default HalfStokeCircle;

const styles = StyleSheet.create({});
