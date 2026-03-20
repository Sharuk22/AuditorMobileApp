import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import tw from "twrnc";

interface InfoCardProps {
  title: string;
  value: string | undefined | null;
  icon: keyof typeof Ionicons.glyphMap;
}

export const InfoCard: React.FC<InfoCardProps> = ({ title, value, icon }) => {
  return (
    <View style={[tw`mb-4`, styles.cardShadow]}>
      <View
        style={tw`bg-white p-4 rounded-2xl border border-blue-100 flex-row items-center`}
      >
        
        <View style={tw`bg-blue-50 p-2.5 rounded-xl mr-4`}>
          <Ionicons name={icon} size={22} color="#3B82F6" />
        </View>

        
        <View style={tw`flex-1`}>
          <Text
            style={tw`text-gray-400 text-[10px] font-bold uppercase tracking-wider`}
          >
            {title}
          </Text>
          <Text
            numberOfLines={2}
            style={tw`text-[#1E3A8A] text-[15px] font-bold mt-0.5`}
          >
            {value ? value : "Not Assigned"}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
});
