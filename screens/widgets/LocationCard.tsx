import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import tw from "twrnc";

interface LocationCardProps {
  location: string;
  isLoading: boolean;
  clockIn?: string | null;
  clockOut?: string | null;
}

export const LocationCard: React.FC<LocationCardProps> = ({
  location,
  isLoading,
  clockIn,
  clockOut,
}) => {
  const isLocationSet = location !== "Not captured" && location !== "";

  return (
    <View style={[tw`mb-4`, styles.cardShadow]}>
      <View
        style={[
          tw`bg-white p-4 rounded-3xl border-[1.2px]`,
          { borderColor: isLocationSet ? "#10B981" : "#E5E7EB" },
        ]}
      >
        {/* GPS Info Row */}
        <View style={tw`flex-row items-center`}>
          <View
            style={[
              tw`p-2.5 rounded-2xl mr-4`,
              {
                backgroundColor: isLocationSet
                  ? "rgba(16, 185, 129, 0.1)"
                  : "rgba(209, 213, 219, 0.1)",
              },
            ]}
          >
            {isLoading ? (
              <ActivityIndicator size={24} color="#3B82F6" />
            ) : (
              <Ionicons
                name={isLocationSet ? "location" : "location-outline"}
                size={24}
                color={isLocationSet ? "#10B981" : "#9CA3AF"}
              />
            )}
          </View>

          <View style={tw`flex-1`}>
            <Text
              style={tw`text-gray-400 text-[10px] font-bold uppercase tracking-widest`}
            >
              Captured Location
            </Text>
            <Text
              numberOfLines={1}
              style={[
                tw`text-[14px] font-bold mt-0.5`,
                { color: isLocationSet ? "#1E3A8A" : "#9CA3AF" },
              ]}
            >
              {isLoading ? "Fetching GPS..." : location}
            </Text>
          </View>
        </View>

        
        {clockIn && (
          <View
            style={tw`mt-4 pt-4 border-t border-gray-50 flex-row items-center justify-between`}
          >
            {/* Start Time */}
            <View style={tw`flex-row items-center flex-1`}>
              <View
                style={tw`w-2 h-2 rounded-full bg-green-500 mr-2 shadow-sm`}
              />
              <View>
                <Text style={tw`text-gray-400 text-[8px] font-bold uppercase`}>
                  Clock In
                </Text>
                <Text style={tw`text-[#1E3A8A] text-[13px] font-extrabold`}>
                  {clockIn}
                </Text>
              </View>
            </View>

            {/* Middle Divider */}
            <View style={tw`h-6 w-[1px] bg-gray-100 mx-2`} />

            {/* End Time */}
            <View style={tw`flex-row items-center flex-1 justify-end`}>
              <View>
                <Text
                  style={tw`text-gray-400 text-[8px] font-bold uppercase text-right`}
                >
                  Clock Out
                </Text>
                <Text
                  style={tw`text-[#1E3A8A] text-[13px] font-extrabold text-right`}
                >
                  {clockOut || "--:--"}
                </Text>
              </View>
              <View
                style={tw`w-2 h-2 rounded-full ${clockOut ? "bg-red-500" : "bg-gray-200"} ml-2 shadow-sm`}
              />
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
});
