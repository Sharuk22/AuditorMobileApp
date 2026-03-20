import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import { Animated, Easing, Image, Platform } from "react-native";
import tw from "twrnc";

type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const scaleAnim = useRef(new Animated.Value(1.15)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1.0,
        duration: 900,
        useNativeDriver: Platform.OS !== "web",
        easing: Easing.out(Easing.cubic),
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: Platform.OS !== "web",
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace("Login");
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={["#BAE6FD", "#38BDF8", "#1E40AF"]}
      style={tw`flex-1 justify-center items-center`}
    >
      <Animated.View
        style={[
          tw`w-40 h-40 rounded-3xl border-4 border-white overflow-hidden bg-white`,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
            ...Platform.select({
              web: { boxShadow: "0px 8px 18px rgba(0,0,0,0.26)" },
              default: { elevation: 18 },
            }),
          },
        ]}
      >
        <Image
          source={require("../assets/logo.jpg")}
          style={tw`w-full h-full`}
          resizeMode="cover"
        />
      </Animated.View>
    </LinearGradient>
  );
};

export default SplashScreen;
