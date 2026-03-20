import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import tw from "twrnc";

const API_URL = "http://192.168.43.254:5000/api/auth/login";

type RootStackParamList = {
  Login: undefined;
  AuditorDashboard: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);
  const handleLogin = async () => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      Alert.alert("Required", "Please enter both Email and Password.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(API_URL, {
        email: trimmedEmail.toLowerCase(),
        password: trimmedPassword,
      });

      if (response.data.token) {
        await AsyncStorage.setItem("userToken", response.data.token);
        await AsyncStorage.setItem("userData", JSON.stringify(response.data));
        await AsyncStorage.setItem("userId", String(response.data.id));
        navigation.replace("AuditorDashboard");
      }
    } catch (error: any) {
      if (error.response) {
        Alert.alert(
          "Login Failed",
          error.response.data?.message || "Invalid credentials",
        );
      } else {
        Alert.alert("Connection Error", "Check your server connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={["#BAE6FD", "#38BDF8", "#1E40AF"]}
      style={tw`flex-1`}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={tw`flex-1`}
      >
        <ScrollView
          contentContainerStyle={tw`flex-grow justify-center items-center px-6`}
        >
          <View
            style={[tw`bg-white w-full max-w-md p-8 rounded-[24px] shadow-xl`]}
          >
            <View style={tw`items-center mb-6`}>
              <View
                style={tw`w-24 h-24 rounded-2xl border-2 border-gray-100 overflow-hidden bg-white`}
              >
                <Image
                  source={require("../assets/logo.jpg")}
                  style={tw`w-full h-full`}
                  resizeMode="cover"
                />
              </View>
            </View>

            <Text
              style={tw`text-2xl font-bold text-[#1E3A8A] text-center mb-8`}
            >
              Auditor Sign In
            </Text>

            <TextInput
              style={tw`bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 text-gray-800`}
              placeholder="Email address"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            {/* Password Input Area */}
            <View style={tw`relative mb-8`}>
              <TextInput
                style={tw`bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-800 pr-12`}
                placeholder="Password"
                secureTextEntry={!isPasswordVisible}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                style={tw`absolute right-4 top-4`}
                onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              >
                <Ionicons
                  name={isPasswordVisible ? "eye-off" : "eye"}
                  size={24}
                  color="gray"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              style={tw`${loading ? "bg-blue-300" : "bg-[#0EA5E9]"} py-4 rounded-xl items-center shadow-lg`}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={tw`text-white font-bold text-lg`}>Sign In</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default LoginScreen;
