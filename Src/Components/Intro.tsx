import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign } from "@expo/vector-icons";

const Intro = ({
  children,
  color1,
  color2,
  setScreen,
  head,
  des,
}: {
  children: React.ReactNode;
  color1: string;
  color2: string;
  setScreen: React.Dispatch<React.SetStateAction<number>>;
  head: string;
  des: string;
}) => {
  const goToNextPage = () =>
    setScreen((screen) => (screen === 3 ? 3 : screen + 1));
  const goToPrevPage = () =>
    setScreen((screen) => (screen === 1 ? 1 : screen - 1));
  return (
    <View
      style={{
        flex: 1,
        width: "100%",
      }}
    >
      <LinearGradient
        style={{ flex: 1, width: "100%", height: "100%" }}
        locations={[0.3, 0.7]}
        colors={[color1, color2]}
      >
        {children}
        <View style={{ flex: 1, justifyContent: "flex-end", margin: 20 }}>
          <Text
            style={{
              fontFamily: "Extra-Bold",
              fontSize: 32,
              width: "60%",
            }}
          >
            {head}
          </Text>
          <Text
            style={{
              fontFamily: "Opan-Regular",
              fontSize: 15,
              width: "90%",
              height: "28%",
            }}
          >
            {des}
          </Text>
          <View
            style={{
              justifyContent: "space-between",
              alignItems: "center",
              flexDirection: "row",
            }}
          >
            <Pressable onPress={goToPrevPage}>
              <AntDesign name="left" size={24} color="#8B8AD7" />
            </Pressable>
            <Pressable
              onPress={goToNextPage}
              style={{
                width: 50,
                height: 50,
                backgroundColor: "black",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 12,
                alignSelf: "flex-end",
                margin: 8,
              }}
            >
              <AntDesign name="right" size={24} color={color1} />
            </Pressable>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

export default Intro;

const styles = StyleSheet.create({});
