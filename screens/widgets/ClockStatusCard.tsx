import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import tw from "twrnc";

interface ClockStatusCardProps {
  isClockedIn: boolean;
  time: Date | string | null;
}

export const ClockStatusCard: React.FC<ClockStatusCardProps> = ({
  isClockedIn,
  time,
}) => {
  if (!time) return null;
  const dateObj = typeof time === "string" ? new Date(time) : time;

  const gradientColors = isClockedIn
    ? ["#4ADE80", "#16A34A"]
    : ["#FB923C", "#EA580C"];

  return (
    <View style={styles.shadowContainer}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={tw`p-4 rounded-2xl flex-row items-center mb-4`}
      >
        <View style={tw`mr-4 bg-white/20 p-2 rounded-full`}>
          <Ionicons
            name={isClockedIn ? "time" : "log-out"}
            size={28}
            color="white"
          />
        </View>

        <View style={tw`flex-1`}>
          <Text
            style={tw`text-white text-[12px] font-bold uppercase opacity-80`}
          >
            {isClockedIn ? "Attendance: Clocked In" : "Attendance: Clocked Out"}
          </Text>

          <Text style={tw`text-white text-[22px] font-bold mt-0.5`}>
            {dateObj.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: true,
            })}
          </Text>

          <Text style={tw`text-white text-[11px] opacity-80 font-medium`}>
            {dateObj.toLocaleDateString([], {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })}
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  shadowContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
});
