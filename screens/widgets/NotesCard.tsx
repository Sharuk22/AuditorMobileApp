import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import tw from "twrnc";

interface NotesCardProps {
  value: string;
  onChangeText: (text: string) => void;
  selectedFile: any;
  onFileSelect: (file: any) => void;
  onFileRemove: () => void;
}

export const NotesCard: React.FC<NotesCardProps> = ({
  value,
  onChangeText,
  selectedFile,
  onFileSelect,
  onFileRemove,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });
      if (!result.canceled) {
        onFileSelect(result.assets[0]);
      }
    } catch (err) {
      console.log("Error picking document:", err);
    }
  };

  return (
    <View style={[tw`mb-6`, styles.cardShadow]}>
      <View style={tw`bg-white p-4 rounded-3xl border border-blue-100`}>
        <View style={tw`flex-row items-center mb-4`}>
          <View style={tw`bg-blue-50 p-2 rounded-xl`}>
            <Ionicons name="document-text" size={20} color="#3B82F6" />
          </View>
          <Text style={tw`text-[#1E3A8A] text-base font-bold ml-3`}>
            Audit Observations & Notes
          </Text>
        </View>

        <TextInput
          multiline
          numberOfLines={4}
          value={value}
          onChangeText={onChangeText}
          placeholder="Type any observations or notes here..."
          placeholderTextColor="#94A3B8"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          textAlignVertical="top"
          style={[
            tw`p-4 rounded-2xl text-gray-700 bg-gray-50`,
            {
              minHeight: 120,
              borderColor: isFocused ? "#3B82F6" : "#F1F5F9",
              borderWidth: 1.5,
              fontSize: 15,
            },
          ]}
        />

        <View style={tw`mt-4`}>
          <Text
            style={tw`text-gray-500 text-[11px] font-bold mb-2 uppercase ml-1`}
          >
            Attachments (Optional)
          </Text>
          {!selectedFile ? (
            <TouchableOpacity
              onPress={pickDocument}
              style={tw`flex-row items-center justify-center p-4 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50`}
            >
              <Ionicons name="cloud-upload-outline" size={22} color="#64748B" />
              <Text style={tw`ml-2 text-gray-500 font-semibold`}>
                Upload PDF Report
              </Text>
            </TouchableOpacity>
          ) : (
            <View
              style={tw`flex-row items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-2xl`}
            >
              <View style={tw`flex-row items-center flex-1`}>
                <Ionicons name="document-attach" size={24} color="#3B82F6" />
                <View style={tw`ml-3 flex-1`}>
                  <Text
                    numberOfLines={1}
                    style={tw`text-blue-900 font-bold text-sm`}
                  >
                    {selectedFile.name}
                  </Text>
                  <Text style={tw`text-blue-400 text-[10px]`}>
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </Text>
                </View>
              </View>
              <TouchableOpacity onPress={onFileRemove} style={tw`p-2`}>
                <Ionicons name="close-circle" size={24} color="#EF4444" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
});
