import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

interface DateCardProps {
  date: Date | string | null;
  onTap?: () => void;
  title: string;
  showEdit?: boolean;
  isSmall?: boolean;
}

export const DateCard: React.FC<DateCardProps> = ({
  date,
  onTap,
  title,
  showEdit = false,
  isSmall = false,
}) => {
  const formatDate = (dateVal: Date | string | null) => {
    if (!dateVal || dateVal === "0000-00-00") return "N/A";
    let d = new Date(
      typeof dateVal === "string" ? dateVal.split("T")[0] : dateVal,
    );
    if (isNaN(d.getTime())) return "N/A";
    return `${d.getFullYear()}.${`0${d.getMonth() + 1}`.slice(-2)}.${`0${d.getDate()}`.slice(-2)}`;
  };

  return (
    <TouchableOpacity
      onPress={onTap}
      disabled={!showEdit}
      activeOpacity={0.7}
      style={[tw`${isSmall ? "flex-1" : "w-full"} mb-2`, styles.cardShadow]}
    >
      <View
        style={tw`bg-white ${isSmall ? "p-3" : "p-4"} rounded-2xl border-[1.2px] ${
          showEdit ? "border-blue-400 bg-blue-50/5" : "border-gray-100"
        } flex-row items-center`}
      >
        <View
          style={tw`${showEdit ? "bg-blue-100" : "bg-gray-100"} ${isSmall ? "p-2" : "p-2.5"} rounded-xl mr-3`}
        >
          <Ionicons
            name={
              title.toLowerCase().includes("deadline")
                ? "time-outline"
                : "calendar-outline"
            }
            size={isSmall ? 18 : 22}
            color={showEdit ? "#2563EB" : "#6B7280"}
          />
        </View>
        <View style={tw`flex-1`}>
          <Text
            style={tw`text-gray-400 ${isSmall ? "text-[8px]" : "text-[10px]"} font-bold uppercase tracking-wider`}
          >
            {title}
          </Text>
          <Text
            style={tw`text-[#1E3A8A] ${isSmall ? "text-[13px]" : "text-[15px]"} font-bold mt-0.5`}
          >
            {formatDate(date)}
          </Text>
        </View>
        {showEdit && (
          <Ionicons name="chevron-forward" size={16} color="#3B82F6" />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
});
