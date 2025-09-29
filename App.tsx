import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Intro from "./Src/Components/Intro";
import Triangle from "./assets/Svg/Shapes.tsx/Triangle";
import HalfStokeCircle from "./assets/Svg/Shapes.tsx/HalfStokeCircle";
import Screen1 from "./assets/Svg/Screen1";
import StrokeCircle from "./assets/Svg/Shapes.tsx/StrokeCircle";
import Screen2 from "./assets/Svg/Screen2";
import {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import Screen3 from "./assets/Svg/Screen3";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
SplashScreen.preventAutoHideAsync();
export default function App() {
  const [screen, setScreen] = useState(1);
  const shape = useSharedValue(1);
  const height = Dimensions.get("screen").height;
  const [loaded, error] = useFonts({
    "Extra-Bold": require("./assets/Fonts/OpenSans-ExtraBold.ttf"),
    "Opan-Regular": require("./assets/Fonts/OpenSans-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
      switch (screen) {
        case 1:
          shape.value = withTiming(1, {
            duration: 800,
          });
          break;
        case 2:
          shape.value = withTiming(2, {
            duration: 800,
          });
          break;
        default:
          shape.value = withTiming(3, {
            duration: 800,
          });
          break;
      }
    }
  }, [loaded, error, screen]);

  const triangleStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: interpolate(shape.value, [1, 2, 3], [360, 80, -140]) + "deg" },
      { translateY: interpolate(shape.value, [1, 2, 3], [0, 60, 20]) },
      { translateX: interpolate(shape.value, [1, 2, 3], [100, 100, 167]) },
    ],
  }));
  const halfCircleStyle = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: interpolate(shape.value, [1, 2, 3], [120, -120, -20]) + "deg",
      },
    ],
    position: "absolute",
    right: -20,
    top: height / 4 - 50,
  }));
  const circleStyle = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: interpolate(shape.value, [1, 2, 3], [0, -200, 40]) + "deg",
      },
    ],
    position: "absolute",
    left: shape.value === 1 ? -20 : -30,
    top: height / 2 - 10,
  }));
  if (!loaded && !error) {
    return null;
  }
  return (
    <View style={styles.container}>
      {screen === 1 && (
        <Intro
          head="Finance education"
          setScreen={setScreen}
          color1="#FFD700"
          color2="#FFFFFF"
          des="Finance education plays a crucial role in empowering individuals with the knowledge and skills needed to make informed financial decisions."
        >
          <Triangle style={triangleStyle} />
          <HalfStokeCircle style={halfCircleStyle} />
          <Screen1 />
          <StrokeCircle style={circleStyle} />
        </Intro>
      )}
      {screen === 2 && (
        <Intro
          head="Finance
offers"
          des="Finance offers a myriad of opportunities for individuals and businesses alike. From personal financial management to corporate finance strategies, the field encompasses a wide range of services and career paths."
          setScreen={setScreen}
          color1="#8B8AD7"
          color2="#FFFEFC"
        >
          <Triangle style={triangleStyle} />
          <HalfStokeCircle style={halfCircleStyle} />
          <Screen2 />
          <StrokeCircle style={circleStyle} />
        </Intro>
      )}
      {screen === 3 && (
        <Intro
          head="Finance
security"
          des="Finance security is paramount in both personal and business contexts. It encompasses measures and strategies implemented to safeguard financial assets, data, and transactions from threats such as fraud, theft, and cyber attacks."
          setScreen={setScreen}
          color1="#C95C5C"
          color2="#FFFFFF"
        >
          <Triangle style={triangleStyle} />
          <StrokeCircle style={halfCircleStyle} />
          <Screen3 />
          <HalfStokeCircle style={circleStyle} />
        </Intro>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
