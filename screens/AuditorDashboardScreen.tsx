

import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import tw from "twrnc";

const BASE_URL = "http://192.168.43.254:5000/api/universal-audits/get-all";

const AuditorDashboardScreen = () => {
  const navigation = useNavigation();

  const [audits, setAudits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  /* ================= LOGOUT ================= */

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.multiRemove(["userToken", "userId"]);

          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
        },
      },
    ]);
  };

  /* ================= FETCH AUDITS ================= */

  const fetchAudits = useCallback(async (isRefresh = false) => {
    if (!isRefresh) setLoading(true);

    try {
      const token = await AsyncStorage.getItem("userToken");
      const userId = await AsyncStorage.getItem("userId");

      const { data } = await axios.get(BASE_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const unique = data.filter(
        (v, i, arr) => arr.findIndex((t) => t.id === v.id) === i,
      );

      const myAudits = unique.filter(
        (audit) => String(audit.auditor_id) === String(userId),
      );

      setAudits(myAudits);
    } catch (err) {
      console.log("Fetch error:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchAudits();
    }, [fetchAudits]),
  );

  const onRefresh = () => {
    setRefreshing(true);
    fetchAudits(true);
  };

  /* ================= STATS ================= */

  const total = audits.length;
  const completed = audits.filter((a) => a.status === "completed").length;
  const pending = total - completed;

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  /* ================= CARD ================= */

  const renderAuditItem = ({ item }) => {
    const deadline = item.deadline ? item.deadline.split("T")[0] : "N/A";

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={tw`mx-5 mb-4 bg-white/90 rounded-2xl p-4 border border-gray-100 shadow`}
        onPress={() =>
          navigation.navigate("AuditDetail", {
            auditId: item.id,
            branchName: item.society_name,
          })
        }
      >
        <View style={tw`flex-row justify-between items-center`}>
          <View style={tw`flex-row items-center flex-1`}>
            <View style={tw`bg-blue-100 p-3 rounded-xl mr-3`}>
              <Ionicons name="business" size={20} color="#2563eb" />
            </View>

            <View style={tw`flex-1`}>
              <Text style={tw`text-gray-900 font-bold text-sm`}>
                {item.society_name}
              </Text>

              <Text style={tw`text-gray-500 text-xs`}>
                {item.district} District
              </Text>
            </View>
          </View>

          <View style={tw`bg-green-100 px-2 py-1 rounded-md`}>
            <Text style={tw`text-green-700 text-xs font-bold`}>
              {item.status || "Active"}
            </Text>
          </View>
        </View>

        <View
          style={tw`mt-3 pt-3 border-t border-gray-100 flex-row justify-between`}
        >
          <View style={tw`flex-row items-center`}>
            <Ionicons name="calendar-outline" size={14} color="#9ca3af" />
            <Text style={tw`ml-1 text-gray-500 text-xs`}>Due: {deadline}</Text>
          </View>

          <Ionicons name="chevron-forward" size={16} color="#9ca3af" />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50`}>
      <StatusBar barStyle="light-content" />

      {/* ================= HEADER ================= */}

      <LinearGradient
        colors={["#0EA5E9", "#1E40AF"]}
        style={tw`px-6 pt-12 pb-10 rounded-b-[30px]`}
      >
        <View style={tw`flex-row justify-between items-center`}>
          <View>
            <Text style={tw`text-blue-100 text-xs`}>Welcome</Text>

            <Text style={tw`text-white text-2xl font-bold`}>
              Auditor Dashboard
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleLogout}
            style={tw`bg-white/20 p-2 rounded-full`}
          >
            <Ionicons name="log-out-outline" size={22} color="white" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* ================= PROGRESS CARD ================= */}

      <View style={tw`mx-5 mt-6 mb-6`}>
        <View
          style={tw`bg-white/90 p-5 rounded-3xl shadow border border-gray-100`}
        >
          <View style={tw`flex-row justify-between items-center mb-3`}>
            <Text style={tw`text-gray-800 font-bold`}>
              Audit Overall Progress
            </Text>

            <View style={tw`bg-blue-600 px-3 py-1 rounded-lg`}>
              <Text style={tw`text-white text-xs font-bold`}>{progress}%</Text>
            </View>
          </View>

          <View style={tw`h-2 bg-gray-200 rounded-full overflow-hidden mb-5`}>
            <View style={[tw`h-full bg-blue-500`, { width: `${progress}%` }]} />
          </View>

          <View style={tw`flex-row justify-around`}>
            <View style={tw`items-center`}>
              <Text style={tw`text-lg font-bold text-gray-900`}>{total}</Text>
              <Text style={tw`text-gray-400 text-xs`}>Total</Text>
            </View>

            <View style={tw`items-center`}>
              <Text style={tw`text-lg font-bold text-green-600`}>
                {completed}
              </Text>
              <Text style={tw`text-gray-400 text-xs`}>Completed</Text>
            </View>

            <View style={tw`items-center`}>
              <Text style={tw`text-lg font-bold text-yellow-600`}>
                {pending}
              </Text>
              <Text style={tw`text-gray-400 text-xs`}>Pending</Text>
            </View>
          </View>
        </View>
      </View>

      {/* ================= AUDIT LIST ================= */}

      <FlatList
        data={audits}
        renderItem={renderAuditItem}
        keyExtractor={(item, index) => item.id?.toString() ?? index.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={() => (
          <Text style={tw`mx-6 mb-3 text-gray-800 font-bold text-lg`}>
            Assigned Audits
          </Text>
        )}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator style={tw`mt-10`} size="large" color="#2563eb" />
          ) : (
            <View style={tw`items-center mt-10`}>
              <Ionicons name="clipboard-outline" size={50} color="#cbd5e1" />
              <Text style={tw`text-gray-400 mt-2`}>No audits found</Text>
            </View>
          )
        }
        contentContainerStyle={tw`pb-10`}
      />
    </SafeAreaView>
  );
};

export default AuditorDashboardScreen;
