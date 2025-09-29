import * as React from "react";
import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";
import Animated from "react-native-reanimated";
const Triangle = (style: { style?: StyleProp<ViewStyle> }) => (
  <Animated.View {...style}>
    <Svg width={94} height={125} viewBox="0 0 94 125" fill="none">
      <Path
        d="M58.0695 124.067L0.729797 -9.49753L93.5249 35.2693L58.0695 124.067Z"
        fill="#232323"
      />
    </Svg>
  </Animated.View>
);
export default Triangle;
