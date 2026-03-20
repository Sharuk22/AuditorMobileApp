// // // // // // // // import { Ionicons } from "@expo/vector-icons";
// // // // // // // // import AsyncStorage from "@react-native-async-storage/async-storage";
// // // // // // // // import { useNavigation, useRoute } from "@react-navigation/native";
// // // // // // // // import { LinearGradient } from "expo-linear-gradient";
// // // // // // // // import * as Location from "expo-location";
// // // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // // import {
// // // // // // // //   ActivityIndicator,
// // // // // // // //   Alert,
// // // // // // // //   Platform,
// // // // // // // //   SafeAreaView,
// // // // // // // //   ScrollView,
// // // // // // // //   StatusBar,
// // // // // // // //   Text,
// // // // // // // //   TextInput,
// // // // // // // //   TouchableOpacity,
// // // // // // // //   View,
// // // // // // // // } from "react-native";
// // // // // // // // import tw from "twrnc";

// // // // // // // // // Widgets
// // // // // // // // import { DateCard } from "./widgets/DateCard";
// // // // // // // // import { InfoCard } from "./widgets/InfoCard";
// // // // // // // // import { LocationCard } from "./widgets/LocationCard";
// // // // // // // // import { NotesCard } from "./widgets/NotesCard";

// // // // // // // // const BASE_URL = "http://192.168.43.254:5000/api";

// // // // // // // // const AuditDetailScreen = () => {
// // // // // // // //   const route = useRoute<any>();
// // // // // // // //   const navigation = useNavigation<any>();
// // // // // // // //   const { auditId, branchName } = route.params || {};

// // // // // // // //   const [assignedDate, setAssignedDate] = useState<string | null>(null);
// // // // // // // //   const [deadline, setDeadline] = useState<string | null>(null);
// // // // // // // //   const [locationText, setLocationText] = useState("Not captured");

// // // // // // // //   const [isClockedIn, setIsClockedIn] = useState(false);
// // // // // // // //   const [clockInTime, setClockInTime] = useState<string | null>(null);
// // // // // // // //   const [clockOutTime, setClockOutTime] = useState<string | null>(null);

// // // // // // // //   const [notes, setNotes] = useState("");
// // // // // // // //   const [auditFile, setAuditFile] = useState<any>(null);

// // // // // // // //   const [todoList, setTodoList] = useState<any[]>([]);
// // // // // // // //   const [newTask, setNewTask] = useState("");
// // // // // // // //   const [taskNote, setTaskNote] = useState("");

// // // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // // // //   const [isInitialLoading, setIsInitialLoading] = useState(true);
// // // // // // // //   const [isFetchingLocation, setIsFetchingLocation] = useState(false);

// // // // // // // //   useEffect(() => {
// // // // // // // //     const init = async () => {
// // // // // // // //       await fetchAuditDetails();
// // // // // // // //       await checkLocalClockStatus();
// // // // // // // //     };
// // // // // // // //     init();
// // // // // // // //   }, []);

// // // // // // // //   const checkLocalClockStatus = async () => {
// // // // // // // //     try {
// // // // // // // //       const savedIn = await AsyncStorage.getItem(`@clockIn_${auditId}`);
// // // // // // // //       const savedOut = await AsyncStorage.getItem(`@clockOut_${auditId}`);
// // // // // // // //       const savedLoc = await AsyncStorage.getItem(`@location_${auditId}`);

// // // // // // // //       if (savedIn) setClockInTime(savedIn);
// // // // // // // //       if (savedLoc) setLocationText(savedLoc);

// // // // // // // //       if (savedOut) {
// // // // // // // //         setClockOutTime(savedOut);
// // // // // // // //         setIsClockedIn(false);
// // // // // // // //       } else if (savedIn) {
// // // // // // // //         setIsClockedIn(true);
// // // // // // // //       }
// // // // // // // //     } catch (e) {
// // // // // // // //       console.log("Local storage error", e);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const fetchAuditDetails = async () => {
// // // // // // // //     try {
// // // // // // // //       const token = await AsyncStorage.getItem("userToken");
// // // // // // // //       const res = await fetch(`${BASE_URL}/universal-audits/get-all`, {
// // // // // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // // // // //       });
// // // // // // // //       const data = await res.json();

// // // // // // // //       const audit = data.find(
// // // // // // // //         (a: any) =>
// // // // // // // //           String(a.id).replace(/[<>]/g, "") ===
// // // // // // // //           String(auditId).replace(/[<>]/g, ""),
// // // // // // // //       );

// // // // // // // //       if (audit) {
// // // // // // // //         setAssignedDate(audit.assigned_date?.split("T")[0]);
// // // // // // // //         setDeadline(audit.deadline?.split("T")[0]);
// // // // // // // //         setNotes(audit.notes || "");
// // // // // // // //         if (audit.todos) {
// // // // // // // //           const parsed =
// // // // // // // //             typeof audit.todos === "string"
// // // // // // // //               ? JSON.parse(audit.todos)
// // // // // // // //               : audit.todos;
// // // // // // // //           setTodoList(parsed || []);
// // // // // // // //         }
// // // // // // // //       }
// // // // // // // //     } catch (err) {
// // // // // // // //       console.log("Fetch error:", err);
// // // // // // // //     } finally {
// // // // // // // //       setIsInitialLoading(false);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleClockAction = async () => {
// // // // // // // //     const now = new Date().toLocaleTimeString("en-US", {
// // // // // // // //       hour: "2-digit",
// // // // // // // //       minute: "2-digit",
// // // // // // // //       hour12: true,
// // // // // // // //     });

// // // // // // // //     if (!isClockedIn) {
// // // // // // // //       setIsFetchingLocation(true);
// // // // // // // //       try {
// // // // // // // //         const { status } = await Location.requestForegroundPermissionsAsync();
// // // // // // // //         if (status !== "granted") return Alert.alert("GPS permission denied");

// // // // // // // //         const loc = await Location.getCurrentPositionAsync({});
// // // // // // // //         let locName = `Lat: ${loc.coords.latitude.toFixed(2)}, Lng: ${loc.coords.longitude.toFixed(2)}`;
// // // // // // // //         if (Platform.OS !== "web") {
// // // // // // // //           const address = await Location.reverseGeocodeAsync(loc.coords);
// // // // // // // //           if (address.length > 0)
// // // // // // // //             locName = `${address[0].name || ""}, ${address[0].city || ""}`;
// // // // // // // //         }

// // // // // // // //         await AsyncStorage.setItem(`@clockIn_${auditId}`, now);
// // // // // // // //         await AsyncStorage.removeItem(`@clockOut_${auditId}`);
// // // // // // // //         await AsyncStorage.setItem(`@location_${auditId}`, locName);

// // // // // // // //         setClockInTime(now);
// // // // // // // //         setClockOutTime(null);
// // // // // // // //         setLocationText(locName);
// // // // // // // //         setIsClockedIn(true);
// // // // // // // //         Alert.alert("Clocked In", `Started at ${now}`);
// // // // // // // //       } catch (err) {
// // // // // // // //         Alert.alert("Error", "Could not capture location.");
// // // // // // // //       } finally {
// // // // // // // //         setIsFetchingLocation(false);
// // // // // // // //       }
// // // // // // // //     } else {
// // // // // // // //       Alert.alert("Clock Out", "Do you want to clock out?", [
// // // // // // // //         { text: "Cancel", style: "cancel" },
// // // // // // // //         {
// // // // // // // //           text: "Yes",
// // // // // // // //           onPress: async () => {
// // // // // // // //             await AsyncStorage.setItem(`@clockOut_${auditId}`, now);
// // // // // // // //             setClockOutTime(now);
// // // // // // // //             setIsClockedIn(false);
// // // // // // // //           },
// // // // // // // //         },
// // // // // // // //       ]);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleAddTask = () => {
// // // // // // // //     if (!newTask.trim()) return;
// // // // // // // //     const newTodo = {
// // // // // // // //       id: Date.now(),
// // // // // // // //       title: newTask,
// // // // // // // //       note: taskNote,
// // // // // // // //       done: false,
// // // // // // // //     };
// // // // // // // //     setTodoList([...todoList, newTodo]);
// // // // // // // //     setNewTask("");
// // // // // // // //     setTaskNote("");
// // // // // // // //   };

// // // // // // // //   const toggleTask = (id: number) => {
// // // // // // // //     setTodoList(
// // // // // // // //       todoList.map((task) =>
// // // // // // // //         task.id === id ? { ...task, done: !task.done } : task,
// // // // // // // //       ),
// // // // // // // //     );
// // // // // // // //   };

// // // // // // // //   const submitFinalReport = async () => {
// // // // // // // //     if (!auditId) return Alert.alert("Error", "Audit ID not found");

// // // // // // // //     setIsSubmitting(true);

// // // // // // // //     try {
// // // // // // // //       const token = await AsyncStorage.getItem("userToken");
// // // // // // // //       const userId = await AsyncStorage.getItem("userId");

// // // // // // // //       const cleanId = String(auditId).replace(/[<>]/g, "");

// // // // // // // //       const formData = new FormData();

// // // // // // // //       formData.append("notes", notes?.trim() || "");
// // // // // // // //       formData.append("clockIn", clockInTime || "");
// // // // // // // //       formData.append("clockOut", clockOutTime || "");
// // // // // // // //       formData.append("locationName", locationText || "");
// // // // // // // //       formData.append("progress", "100");
// // // // // // // //       formData.append("status", "completed");
// // // // // // // //       formData.append("todos", JSON.stringify(todoList || []));
// // // // // // // //       formData.append("userId", userId || "");

// // // // // // // //       if (auditFile) {
// // // // // // // //         const fileAsset = auditFile.assets ? auditFile.assets[0] : auditFile;

// // // // // // // //         if (fileAsset && fileAsset.uri) {
// // // // // // // //           // blob uri එක real content බවට පත් කරනවා
// // // // // // // //           const blobRes = await fetch(fileAsset.uri);
// // // // // // // //           const blob = await blobRes.blob();

// // // // // // // //           const fileName = fileAsset.name || `audit_${cleanId}.pdf`;
// // // // // // // //           const fileType = fileAsset.mimeType || "application/pdf";

// // // // // // // //           console.log("📎 Attaching real blob file:", {
// // // // // // // //             name: fileName,
// // // // // // // //             type: fileType,
// // // // // // // //             size: blob.size,
// // // // // // // //           });

// // // // // // // //           formData.append("audit_pdf", blob, fileName);
// // // // // // // //         } else {
// // // // // // // //           console.log("⚠️ File asset තියෙනවා උනත් uri නෑ");
// // // // // // // //         }
// // // // // // // //       } else {
// // // // // // // //         console.log("⚠️ File තෝරලා නෑ");
// // // // // // // //       }

// // // // // // // //       console.log("Sending request with FormData...");

// // // // // // // //       const response = await fetch(
// // // // // // // //         `${BASE_URL}/universal-audits/${cleanId}/submit-report`,
// // // // // // // //         {
// // // // // // // //           method: "POST",
// // // // // // // //           body: formData,
// // // // // // // //           headers: {
// // // // // // // //             Authorization: `Bearer ${token}`,
// // // // // // // //           },
// // // // // // // //         },
// // // // // // // //       );

// // // // // // // //       const data = await response.json();

// // // // // // // //       if (data.success) {
// // // // // // // //         await AsyncStorage.multiRemove([
// // // // // // // //           `@clockIn_${auditId}`,
// // // // // // // //           `@clockOut_${auditId}`,
// // // // // // // //           `@location_${auditId}`,
// // // // // // // //         ]);

// // // // // // // //         Alert.alert("Success", "Audit සුරකින ලදී!");
// // // // // // // //         navigation.goBack();
// // // // // // // //       } else {
// // // // // // // //         Alert.alert("Error", data.error || data.message || "සුරැකීම අසාර්ථකයි");
// // // // // // // //       }
// // // // // // // //     } catch (err: any) {
// // // // // // // //       console.error("Submit failed:", err.message, err.stack);
// // // // // // // //       Alert.alert(
// // // // // // // //         "Error",
// // // // // // // //         "දත්ත යැවීම අසාර්ථකයි. Network හෝ file ගැටලුවක් තියෙන්න පුළුවන්.",
// // // // // // // //       );
// // // // // // // //     } finally {
// // // // // // // //       setIsSubmitting(false);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   if (isInitialLoading)
// // // // // // // //     return (
// // // // // // // //       <View style={tw`flex-1 justify-center items-center bg-white`}>
// // // // // // // //         <ActivityIndicator size="large" color="#1E40AF" />
// // // // // // // //         <Text style={tw`mt-3 text-blue-800 font-medium`}>
// // // // // // // //           Loading Audit Details...
// // // // // // // //         </Text>
// // // // // // // //       </View>
// // // // // // // //     );

// // // // // // // //   return (
// // // // // // // //     <SafeAreaView style={tw`flex-1 bg-gray-100`}>
// // // // // // // //       <StatusBar barStyle="light-content" />
// // // // // // // //       <LinearGradient
// // // // // // // //         colors={["#38BDF8", "#1E40AF"]}
// // // // // // // //         style={tw`px-4 pt-10 pb-6 rounded-b-3xl shadow-lg`}
// // // // // // // //       >
// // // // // // // //         <View style={tw`flex-row justify-between items-center`}>
// // // // // // // //           <View>
// // // // // // // //             <Text style={tw`text-white text-xl font-bold`}>Audit Profile</Text>
// // // // // // // //             <Text style={tw`text-blue-100 text-sm`}>{branchName}</Text>
// // // // // // // //           </View>
// // // // // // // //           <TouchableOpacity onPress={() => navigation.goBack()}>
// // // // // // // //             <Ionicons name="close-circle" size={30} color="white" />
// // // // // // // //           </TouchableOpacity>
// // // // // // // //         </View>
// // // // // // // //       </LinearGradient>

// // // // // // // //       <ScrollView contentContainerStyle={tw`p-5`}>
// // // // // // // //         <InfoCard title="Institution" value={branchName} icon="business" />
// // // // // // // //         <View style={tw`flex-row justify-between mb-4`}>
// // // // // // // //           <DateCard title="Assigned" date={assignedDate} isSmall />
// // // // // // // //           <DateCard title="Deadline" date={deadline} isSmall />
// // // // // // // //         </View>

// // // // // // // //         <LocationCard
// // // // // // // //           location={locationText}
// // // // // // // //           isLoading={isFetchingLocation}
// // // // // // // //           clockIn={clockInTime}
// // // // // // // //           clockOut={clockOutTime}
// // // // // // // //         />

// // // // // // // //         <TouchableOpacity
// // // // // // // //           onPress={handleClockAction}
// // // // // // // //           style={tw`my-4 rounded-2xl overflow-hidden shadow-md`}
// // // // // // // //         >
// // // // // // // //           <LinearGradient
// // // // // // // //             colors={
// // // // // // // //               isClockedIn ? ["#F87171", "#B91C1B"] : ["#34D399", "#065F46"]
// // // // // // // //             }
// // // // // // // //             style={tw`py-4 items-center`}
// // // // // // // //           >
// // // // // // // //             <Text style={tw`text-white font-bold text-lg`}>
// // // // // // // //               {isClockedIn ? "CLOCK OUT" : "CLOCK IN"}
// // // // // // // //             </Text>
// // // // // // // //           </LinearGradient>
// // // // // // // //         </TouchableOpacity>

// // // // // // // //         <View
// // // // // // // //           style={tw`bg-white p-4 rounded-2xl mb-4 border border-blue-50 shadow-sm`}
// // // // // // // //         >
// // // // // // // //           <Text style={tw`font-bold mb-3 text-blue-800`}>Daily Todo Tasks</Text>
// // // // // // // //           <TextInput
// // // // // // // //             value={newTask}
// // // // // // // //             onChangeText={setNewTask}
// // // // // // // //             placeholder="Enter Task"
// // // // // // // //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// // // // // // // //           />
// // // // // // // //           <TextInput
// // // // // // // //             value={taskNote}
// // // // // // // //             onChangeText={setTaskNote}
// // // // // // // //             placeholder="Add note for this task"
// // // // // // // //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// // // // // // // //           />
// // // // // // // //           <TouchableOpacity
// // // // // // // //             onPress={handleAddTask}
// // // // // // // //             style={tw`bg-blue-600 py-3 rounded-xl items-center`}
// // // // // // // //           >
// // // // // // // //             <Text style={tw`text-white font-bold`}>ADD TASK</Text>
// // // // // // // //           </TouchableOpacity>
// // // // // // // //         </View>

// // // // // // // //         {todoList.map((item) => (
// // // // // // // //           <TouchableOpacity
// // // // // // // //             key={item.id}
// // // // // // // //             onPress={() => toggleTask(item.id)}
// // // // // // // //             style={tw`bg-white p-3 rounded-xl mb-2 shadow-sm border-l-4 ${item.done ? "border-green-400" : "border-blue-400"}`}
// // // // // // // //           >
// // // // // // // //             <View style={tw`flex-row items-center`}>
// // // // // // // //               <Ionicons
// // // // // // // //                 name={item.done ? "checkbox" : "square-outline"}
// // // // // // // //                 size={22}
// // // // // // // //                 color={item.done ? "#22C55E" : "#6B7280"}
// // // // // // // //               />
// // // // // // // //               <View style={tw`ml-2 flex-1`}>
// // // // // // // //                 <Text
// // // // // // // //                   style={[
// // // // // // // //                     tw`text-gray-800 font-medium`,
// // // // // // // //                     item.done && {
// // // // // // // //                       textDecorationLine: "line-through",
// // // // // // // //                       color: "gray",
// // // // // // // //                     },
// // // // // // // //                   ]}
// // // // // // // //                 >
// // // // // // // //                   {item.title}
// // // // // // // //                 </Text>
// // // // // // // //                 {item.note ? (
// // // // // // // //                   <Text style={tw`text-gray-500 text-sm mt-1`}>
// // // // // // // //                     {item.note}
// // // // // // // //                   </Text>
// // // // // // // //                 ) : null}
// // // // // // // //               </View>
// // // // // // // //             </View>
// // // // // // // //           </TouchableOpacity>
// // // // // // // //         ))}

// // // // // // // //         <View style={tw`h-0.5 bg-gray-300 my-6`} />

// // // // // // // //         <NotesCard
// // // // // // // //           value={notes}
// // // // // // // //           onChangeText={setNotes}
// // // // // // // //           selectedFile={auditFile}
// // // // // // // //           onFileSelect={setAuditFile}
// // // // // // // //           onFileRemove={() => setAuditFile(null)}
// // // // // // // //         />

// // // // // // // //         <TouchableOpacity
// // // // // // // //           onPress={submitFinalReport}
// // // // // // // //           disabled={isSubmitting}
// // // // // // // //           style={tw`bg-blue-900 py-4 rounded-2xl items-center mt-4 mb-12 shadow-lg ${isSubmitting ? "opacity-50" : ""}`}
// // // // // // // //         >
// // // // // // // //           {isSubmitting ? (
// // // // // // // //             <ActivityIndicator color="white" />
// // // // // // // //           ) : (
// // // // // // // //             <Text style={tw`text-white font-bold text-lg`}>
// // // // // // // //               SAVE ALL CHANGES
// // // // // // // //             </Text>
// // // // // // // //           )}
// // // // // // // //         </TouchableOpacity>
// // // // // // // //       </ScrollView>
// // // // // // // //     </SafeAreaView>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default AuditDetailScreen;

// // // // // // // import { Ionicons } from "@expo/vector-icons";
// // // // // // // import AsyncStorage from "@react-native-async-storage/async-storage";
// // // // // // // import { useNavigation, useRoute } from "@react-navigation/native";
// // // // // // // import { LinearGradient } from "expo-linear-gradient";
// // // // // // // import * as Location from "expo-location";
// // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // import {
// // // // // // //   ActivityIndicator,
// // // // // // //   Alert,
// // // // // // //   Platform,
// // // // // // //   SafeAreaView,
// // // // // // //   ScrollView,
// // // // // // //   StatusBar,
// // // // // // //   Text,
// // // // // // //   TextInput,
// // // // // // //   TouchableOpacity,
// // // // // // //   View,
// // // // // // // } from "react-native";
// // // // // // // import tw from "twrnc";

// // // // // // // // Widgets
// // // // // // // import { DateCard } from "./widgets/DateCard";
// // // // // // // import { InfoCard } from "./widgets/InfoCard";
// // // // // // // import { LocationCard } from "./widgets/LocationCard";
// // // // // // // import { NotesCard } from "./widgets/NotesCard";

// // // // // // // const BASE_URL = "http://192.168.43.254:5000/api";

// // // // // // // const AuditDetailScreen = () => {
// // // // // // //   const route = useRoute<any>();
// // // // // // //   const navigation = useNavigation<any>();
// // // // // // //   const { auditId, branchName } = route.params || {};

// // // // // // //   const [assignedDate, setAssignedDate] = useState<string | null>(null);
// // // // // // //   const [deadline, setDeadline] = useState<string | null>(null);
// // // // // // //   const [locationText, setLocationText] = useState("Not captured");

// // // // // // //   const [isClockedIn, setIsClockedIn] = useState(false);
// // // // // // //   const [clockInTime, setClockInTime] = useState<string | null>(null);
// // // // // // //   const [clockOutTime, setClockOutTime] = useState<string | null>(null);

// // // // // // //   const [notes, setNotes] = useState("");
// // // // // // //   const [auditFile, setAuditFile] = useState<any>(null);

// // // // // // //   const [todoList, setTodoList] = useState<any[]>([]);
// // // // // // //   const [newTask, setNewTask] = useState("");
// // // // // // //   const [taskNote, setTaskNote] = useState("");

// // // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // // //   const [isInitialLoading, setIsInitialLoading] = useState(true);
// // // // // // //   const [isFetchingLocation, setIsFetchingLocation] = useState(false);

// // // // // // //   useEffect(() => {
// // // // // // //     const init = async () => {
// // // // // // //       await fetchAuditDetails();
// // // // // // //       await checkLocalClockStatus();
// // // // // // //     };
// // // // // // //     init();
// // // // // // //   }, []);

// // // // // // //   const checkLocalClockStatus = async () => {
// // // // // // //     try {
// // // // // // //       const savedIn = await AsyncStorage.getItem(`@clockIn_${auditId}`);
// // // // // // //       const savedOut = await AsyncStorage.getItem(`@clockOut_${auditId}`);
// // // // // // //       const savedLoc = await AsyncStorage.getItem(`@location_${auditId}`);

// // // // // // //       if (savedIn) setClockInTime(savedIn);
// // // // // // //       if (savedLoc) setLocationText(savedLoc);

// // // // // // //       if (savedOut) {
// // // // // // //         setClockOutTime(savedOut);
// // // // // // //         setIsClockedIn(false);
// // // // // // //       } else if (savedIn) {
// // // // // // //         setIsClockedIn(true);
// // // // // // //       }
// // // // // // //     } catch (e) {
// // // // // // //       console.log("Local storage error", e);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const fetchAuditDetails = async () => {
// // // // // // //     try {
// // // // // // //       const token = await AsyncStorage.getItem("userToken");
// // // // // // //       const res = await fetch(`${BASE_URL}/universal-audits/get-all`, {
// // // // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // // // //       });
// // // // // // //       const data = await res.json();

// // // // // // //       const audit = data.find(
// // // // // // //         (a: any) =>
// // // // // // //           String(a.id).replace(/[<>]/g, "") ===
// // // // // // //           String(auditId).replace(/[<>]/g, ""),
// // // // // // //       );

// // // // // // //       if (audit) {
// // // // // // //         setAssignedDate(audit.assigned_date?.split("T")[0]);
// // // // // // //         setDeadline(audit.deadline?.split("T")[0]);
// // // // // // //         setNotes(audit.notes || "");
// // // // // // //         if (audit.todos) {
// // // // // // //           const parsed =
// // // // // // //             typeof audit.todos === "string"
// // // // // // //               ? JSON.parse(audit.todos)
// // // // // // //               : audit.todos;
// // // // // // //           setTodoList(parsed || []);
// // // // // // //         }
// // // // // // //       }
// // // // // // //     } catch (err) {
// // // // // // //       console.log("Fetch error:", err);
// // // // // // //     } finally {
// // // // // // //       setIsInitialLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleClockAction = async () => {
// // // // // // //     const now = new Date().toLocaleTimeString("en-US", {
// // // // // // //       hour: "2-digit",
// // // // // // //       minute: "2-digit",
// // // // // // //       hour12: true,
// // // // // // //     });

// // // // // // //     if (!isClockedIn) {
// // // // // // //       setIsFetchingLocation(true);
// // // // // // //       try {
// // // // // // //         const { status } = await Location.requestForegroundPermissionsAsync();
// // // // // // //         if (status !== "granted") return Alert.alert("GPS permission denied");

// // // // // // //         const loc = await Location.getCurrentPositionAsync({});
// // // // // // //         let locName = `Lat: ${loc.coords.latitude.toFixed(
// // // // // // //           2,
// // // // // // //         )}, Lng: ${loc.coords.longitude.toFixed(2)}`;
// // // // // // //         if (Platform.OS !== "web") {
// // // // // // //           const address = await Location.reverseGeocodeAsync(loc.coords);
// // // // // // //           if (address.length > 0)
// // // // // // //             locName = `${address[0].name || ""}, ${address[0].city || ""}`;
// // // // // // //         }

// // // // // // //         await AsyncStorage.setItem(`@clockIn_${auditId}`, now);
// // // // // // //         await AsyncStorage.removeItem(`@clockOut_${auditId}`);
// // // // // // //         await AsyncStorage.setItem(`@location_${auditId}`, locName);

// // // // // // //         setClockInTime(now);
// // // // // // //         setClockOutTime(null);
// // // // // // //         setLocationText(locName);
// // // // // // //         setIsClockedIn(true);
// // // // // // //         Alert.alert("Clocked In", `Started at ${now}`);
// // // // // // //       } catch (err) {
// // // // // // //         Alert.alert("Error", "Could not capture location.");
// // // // // // //       } finally {
// // // // // // //         setIsFetchingLocation(false);
// // // // // // //       }
// // // // // // //     } else {
// // // // // // //       Alert.alert("Clock Out", "Do you want to clock out?", [
// // // // // // //         { text: "Cancel", style: "cancel" },
// // // // // // //         {
// // // // // // //           text: "Yes",
// // // // // // //           onPress: async () => {
// // // // // // //             await AsyncStorage.setItem(`@clockOut_${auditId}`, now);
// // // // // // //             setClockOutTime(now);
// // // // // // //             setIsClockedIn(false);
// // // // // // //           },
// // // // // // //         },
// // // // // // //       ]);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleAddTask = () => {
// // // // // // //     if (!newTask.trim()) return;
// // // // // // //     const newTodo = { id: Date.now(), title: newTask, note: taskNote, done: false };
// // // // // // //     setTodoList([...todoList, newTodo]);
// // // // // // //     setNewTask("");
// // // // // // //     setTaskNote("");
// // // // // // //   };

// // // // // // //   const toggleTask = (id: number) => {
// // // // // // //     setTodoList(
// // // // // // //       todoList.map((task) =>
// // // // // // //         task.id === id ? { ...task, done: !task.done } : task,
// // // // // // //       ),
// // // // // // //     );
// // // // // // //   };

// // // // // // //   const submitFinalReport = async () => {
// // // // // // //     if (!auditId) return Alert.alert("Error", "Audit ID not found");
// // // // // // //     setIsSubmitting(true);

// // // // // // //     try {
// // // // // // //       const token = await AsyncStorage.getItem("userToken");
// // // // // // //       const userId = await AsyncStorage.getItem("userId");
// // // // // // //       const cleanId = String(auditId).replace(/[<>]/g, "");

// // // // // // //       const formData = new FormData();
// // // // // // //       formData.append("notes", notes?.trim() || "");
// // // // // // //       formData.append("clockIn", clockInTime || "");
// // // // // // //       formData.append("clockOut", clockOutTime || "");
// // // // // // //       formData.append("locationName", locationText || "");
// // // // // // //       formData.append("progress", "100");
// // // // // // //       formData.append("status", "completed");
// // // // // // //       formData.append("todos", JSON.stringify(todoList || []));
// // // // // // //       formData.append("userId", userId || "");

// // // // // // //       if (auditFile) {
// // // // // // //         const fileAsset = auditFile.assets ? auditFile.assets[0] : auditFile;
// // // // // // //         if (fileAsset && fileAsset.uri) {
// // // // // // //           const blobRes = await fetch(fileAsset.uri);
// // // // // // //           const blob = await blobRes.blob();
// // // // // // //           const fileName = fileAsset.name || `audit_${cleanId}.pdf`;
// // // // // // //           const fileType = fileAsset.mimeType || "application/pdf";
// // // // // // //           formData.append("audit_pdf", blob, fileName);
// // // // // // //         }
// // // // // // //       }

// // // // // // //       const response = await fetch(
// // // // // // //         `${BASE_URL}/universal-audits/${cleanId}/submit-report`,
// // // // // // //         {
// // // // // // //           method: "POST",
// // // // // // //           body: formData,
// // // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // // //         },
// // // // // // //       );

// // // // // // //       const data = await response.json();

// // // // // // //       if (data.success) {
// // // // // // //         await AsyncStorage.multiRemove([
// // // // // // //           `@clockIn_${auditId}`,
// // // // // // //           `@clockOut_${auditId}`,
// // // // // // //           `@location_${auditId}`,
// // // // // // //         ]);
// // // // // // //         Alert.alert("Success", "Audit සුරකින ලදී!");
// // // // // // //         navigation.goBack();
// // // // // // //       } else {
// // // // // // //         Alert.alert("Error", data.error || data.message || "Save failed");
// // // // // // //       }
// // // // // // //     } catch (err: any) {
// // // // // // //       console.error("Submit failed:", err.message, err.stack);
// // // // // // //       Alert.alert(
// // // // // // //         "Error",
// // // // // // //         "දත්ත යැවීම අසාර්ථකයි. Network හෝ file ගැටලුවක් තියෙන්න පුළුවන්.",
// // // // // // //       );
// // // // // // //     } finally {
// // // // // // //       setIsSubmitting(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   if (isInitialLoading)
// // // // // // //     return (
// // // // // // //       <View style={tw`flex-1 justify-center items-center bg-white`}>
// // // // // // //         <ActivityIndicator size="large" color="#1E40AF" />
// // // // // // //         <Text style={tw`mt-3 text-blue-800 font-medium`}>
// // // // // // //           Loading Audit Details...
// // // // // // //         </Text>
// // // // // // //       </View>
// // // // // // //     );

// // // // // // //   return (
// // // // // // //     <SafeAreaView style={tw`flex-1 bg-gray-100`}>
// // // // // // //       <StatusBar barStyle="light-content" />
// // // // // // //       <LinearGradient
// // // // // // //         colors={["#38BDF8", "#1E40AF"]}
// // // // // // //         style={tw`px-4 pt-10 pb-6 rounded-b-3xl shadow-lg`}
// // // // // // //       >
// // // // // // //         <View style={tw`flex-row justify-between items-center`}>
// // // // // // //           <View>
// // // // // // //             <Text style={tw`text-white text-xl font-bold`}>Audit Profile</Text>
// // // // // // //             <Text style={tw`text-blue-100 text-sm`}>{branchName}</Text>
// // // // // // //           </View>
// // // // // // //           <TouchableOpacity onPress={() => navigation.goBack()}>
// // // // // // //             <Ionicons name="close-circle" size={30} color="white" />
// // // // // // //           </TouchableOpacity>
// // // // // // //         </View>
// // // // // // //       </LinearGradient>

// // // // // // //       <ScrollView contentContainerStyle={tw`p-5`}>
// // // // // // //         <InfoCard title="Institution" value={branchName} icon="business" />
// // // // // // //         <View style={tw`flex-row justify-between mb-4`}>
// // // // // // //           <DateCard title="Assigned" date={assignedDate} isSmall />
// // // // // // //           <DateCard title="Deadline" date={deadline} isSmall />
// // // // // // //         </View>

// // // // // // //         <LocationCard
// // // // // // //           location={locationText}
// // // // // // //           isLoading={isFetchingLocation}
// // // // // // //           clockIn={clockInTime}
// // // // // // //           clockOut={clockOutTime}
// // // // // // //         />

// // // // // // //         <TouchableOpacity
// // // // // // //           onPress={handleClockAction}
// // // // // // //           style={tw`my-4 rounded-2xl overflow-hidden shadow-md`}
// // // // // // //         >
// // // // // // //           <LinearGradient
// // // // // // //             colors={
// // // // // // //               isClockedIn ? ["#F87171", "#B91C1B"] : ["#34D399", "#065F46"]
// // // // // // //             }
// // // // // // //             style={tw`py-4 items-center`}
// // // // // // //           >
// // // // // // //             <Text style={tw`text-white font-bold text-lg`}>
// // // // // // //               {isClockedIn ? "CLOCK OUT" : "CLOCK IN"}
// // // // // // //             </Text>
// // // // // // //           </LinearGradient>
// // // // // // //         </TouchableOpacity>

// // // // // // //         <NotesCard
// // // // // // //           value={notes}
// // // // // // //           onChangeText={setNotes}
// // // // // // //           selectedFile={auditFile}
// // // // // // //           onFileSelect={setAuditFile}
// // // // // // //           onFileRemove={() => setAuditFile(null)}
// // // // // // //         />

// // // // // // //         <TouchableOpacity
// // // // // // //           onPress={submitFinalReport}
// // // // // // //           disabled={isSubmitting}
// // // // // // //           style={tw`bg-blue-900 py-4 rounded-2xl items-center mt-4 mb-12 shadow-lg ${isSubmitting ? "opacity-50" : ""}`}
// // // // // // //         >
// // // // // // //           {isSubmitting ? (
// // // // // // //             <ActivityIndicator color="white" />
// // // // // // //           ) : (
// // // // // // //             <Text style={tw`text-white font-bold text-lg`}>
// // // // // // //               SAVE ALL CHANGES
// // // // // // //             </Text>
// // // // // // //           )}
// // // // // // //         </TouchableOpacity>
// // // // // // //       </ScrollView>
// // // // // // //     </SafeAreaView>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AuditDetailScreen;

// // // // // // // src/screens/AuditDetailScreen.tsx
// // // // // // import { Ionicons } from "@expo/vector-icons";
// // // // // // import AsyncStorage from "@react-native-async-storage/async-storage";
// // // // // // import { useNavigation, useRoute } from "@react-navigation/native";
// // // // // // import { LinearGradient } from "expo-linear-gradient";
// // // // // // import * as Location from "expo-location";
// // // // // // import React, { useEffect, useState } from "react";
// // // // // // import {
// // // // // //   ActivityIndicator,
// // // // // //   Alert,
// // // // // //   Platform,
// // // // // //   ScrollView,
// // // // // //   StatusBar,
// // // // // //   Text,
// // // // // //   TouchableOpacity,
// // // // // //   View,
// // // // // // } from "react-native";
// // // // // // import { SafeAreaView } from "react-native-safe-area-context";
// // // // // // import tw from "twrnc";

// // // // // // // Widgets

// // // // // // const BASE_URL = "http://192.168.43.254:5000/api"; // PC LAN IP

// // // // // // const AuditDetailScreen = () => {
// // // // // //   const route = useRoute<any>();
// // // // // //   const navigation = useNavigation<any>();
// // // // // //   const { auditId, branchName } = route.params || {};

// // // // // //   const [assignedDate, setAssignedDate] = useState<string | null>(null);
// // // // // //   const [deadline, setDeadline] = useState<string | null>(null);
// // // // // //   const [locationText, setLocationText] = useState("Not captured");
// // // // // //   const [isClockedIn, setIsClockedIn] = useState(false);
// // // // // //   const [clockInTime, setClockInTime] = useState<string | null>(null);
// // // // // //   const [clockOutTime, setClockOutTime] = useState<string | null>(null);
// // // // // //   const [notes, setNotes] = useState("");
// // // // // //   const [auditFile, setAuditFile] = useState<any>(null);
// // // // // //   const [todoList, setTodoList] = useState<any[]>([]);
// // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // // //   const [isInitialLoading, setIsInitialLoading] = useState(true);
// // // // // //   const [isFetchingLocation, setIsFetchingLocation] = useState(false);

// // // // // //   useEffect(() => {
// // // // // //     const init = async () => {
// // // // // //       await fetchAuditDetails();
// // // // // //       await checkLocalClockStatus();
// // // // // //     };
// // // // // //     init();
// // // // // //   }, []);

// // // // // //   const checkLocalClockStatus = async () => {
// // // // // //     try {
// // // // // //       const savedIn = await AsyncStorage.getItem(`@clockIn_${auditId}`);
// // // // // //       const savedOut = await AsyncStorage.getItem(`@clockOut_${auditId}`);
// // // // // //       const savedLoc = await AsyncStorage.getItem(`@location_${auditId}`);
// // // // // //       if (savedIn) setClockInTime(savedIn);
// // // // // //       if (savedLoc) setLocationText(savedLoc);
// // // // // //       if (savedOut) setClockOutTime(savedOut);
// // // // // //       setIsClockedIn(!savedOut && !!savedIn);
// // // // // //     } catch (e) {
// // // // // //       console.log("Local storage error", e);
// // // // // //     }
// // // // // //   };

// // // // // //   const fetchAuditDetails = async () => {
// // // // // //     try {
// // // // // //       const token = await AsyncStorage.getItem("userToken");
// // // // // //       const res = await fetch(`${BASE_URL}/universal-audits/get-all`, {
// // // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // // //       });
// // // // // //       const data = await res.json();
// // // // // //       const audit = data.find((a: any) => String(a.id) === String(auditId));
// // // // // //       if (audit) {
// // // // // //         setAssignedDate(audit.assigned_date?.split("T")[0]);
// // // // // //         setDeadline(audit.deadline?.split("T")[0]);
// // // // // //         setNotes(audit.notes || "");
// // // // // //         setTodoList(audit.todos ? JSON.parse(audit.todos) : []);
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.log("Fetch error:", err);
// // // // // //     } finally {
// // // // // //       setIsInitialLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const handleClockAction = async () => {
// // // // // //     const now = new Date().toLocaleTimeString("en-US", {
// // // // // //       hour: "2-digit",
// // // // // //       minute: "2-digit",
// // // // // //       hour12: true,
// // // // // //     });
// // // // // //     if (!isClockedIn) {
// // // // // //       setIsFetchingLocation(true);
// // // // // //       try {
// // // // // //         const { status } = await Location.requestForegroundPermissionsAsync();
// // // // // //         if (status !== "granted") return Alert.alert("GPS permission denied");
// // // // // //         const loc = await Location.getCurrentPositionAsync({});
// // // // // //         let locName = `Lat: ${loc.coords.latitude.toFixed(2)}, Lng: ${loc.coords.longitude.toFixed(2)}`;
// // // // // //         if (Platform.OS !== "web") {
// // // // // //           const addr = await Location.reverseGeocodeAsync(loc.coords);
// // // // // //           if (addr.length)
// // // // // //             locName = `${addr[0].name || ""}, ${addr[0].city || ""}`;
// // // // // //         }
// // // // // //         await AsyncStorage.setItem(`@clockIn_${auditId}`, now);
// // // // // //         await AsyncStorage.removeItem(`@clockOut_${auditId}`);
// // // // // //         await AsyncStorage.setItem(`@location_${auditId}`, locName);
// // // // // //         setClockInTime(now);
// // // // // //         setClockOutTime(null);
// // // // // //         setLocationText(locName);
// // // // // //         setIsClockedIn(true);
// // // // // //         Alert.alert("Clocked In", `Started at ${now}`);
// // // // // //       } catch {
// // // // // //         Alert.alert("Error", "Could not capture location.");
// // // // // //       } finally {
// // // // // //         setIsFetchingLocation(false);
// // // // // //       }
// // // // // //     } else {
// // // // // //       Alert.alert("Clock Out", "Do you want to clock out?", [
// // // // // //         { text: "Cancel", style: "cancel" },
// // // // // //         {
// // // // // //           text: "Yes",
// // // // // //           onPress: async () => {
// // // // // //             await AsyncStorage.setItem(`@clockOut_${auditId}`, now);
// // // // // //             setClockOutTime(now);
// // // // // //             setIsClockedIn(false);
// // // // // //           },
// // // // // //         },
// // // // // //       ]);
// // // // // //     }
// // // // // //   };

// // // // // //   const submitFinalReport = async () => {
// // // // // //     setIsSubmitting(true);
// // // // // //     try {
// // // // // //       const token = await AsyncStorage.getItem("userToken");
// // // // // //       const userId = await AsyncStorage.getItem("userId");
// // // // // //       const formData = new FormData();
// // // // // //       formData.append("notes", notes || "");
// // // // // //       formData.append("clockIn", clockInTime || "");
// // // // // //       formData.append("clockOut", clockOutTime || "");
// // // // // //       formData.append("locationName", locationText || "");
// // // // // //       formData.append("progress", "100");
// // // // // //       formData.append("status", "completed");
// // // // // //       formData.append("todos", JSON.stringify(todoList || []));
// // // // // //       formData.append("userId", userId || "");

// // // // // //       if (auditFile?.uri) {
// // // // // //         const blob = await (await fetch(auditFile.uri)).blob();
// // // // // //         formData.append(
// // // // // //           "audit_pdf",
// // // // // //           blob,
// // // // // //           auditFile.name || `audit_${auditId}.pdf`,
// // // // // //         );
// // // // // //       }

// // // // // //       const res = await fetch(
// // // // // //         `${BASE_URL}/universal-audits/${auditId}/submit-report`,
// // // // // //         {
// // // // // //           method: "POST",
// // // // // //           body: formData,
// // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // //         },
// // // // // //       );
// // // // // //       const data = await res.json();
// // // // // //       if (data.success) {
// // // // // //         await AsyncStorage.multiRemove([
// // // // // //           `@clockIn_${auditId}`,
// // // // // //           `@clockOut_${auditId}`,
// // // // // //           `@location_${auditId}`,
// // // // // //         ]);
// // // // // //         Alert.alert("Success", "Audit saved!");
// // // // // //         navigation.goBack();
// // // // // //       } else {
// // // // // //         Alert.alert("Error", data.error || "Save failed");
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.log(err);
// // // // // //       Alert.alert("Error", "Network or file issue.");
// // // // // //     } finally {
// // // // // //       setIsSubmitting(false);
// // // // // //     }
// // // // // //   };

// // // // // //   if (isInitialLoading)
// // // // // //     return (
// // // // // //       <View style={tw`flex-1 justify-center items-center bg-white`}>
// // // // // //         <ActivityIndicator size="large" color="#1E40AF" />
// // // // // //         <Text style={tw`mt-3 text-blue-800`}>Loading Audit Details...</Text>
// // // // // //       </View>
// // // // // //     );

// // // // // //   return (
// // // // // //     <SafeAreaView style={tw`flex-1 bg-gray-100`}>
// // // // // //       <StatusBar barStyle="light-content" />
// // // // // //       <LinearGradient
// // // // // //         colors={["#38BDF8", "#1E40AF"]}
// // // // // //         style={tw`px-4 pt-10 pb-6 rounded-b-3xl shadow-lg`}
// // // // // //       >
// // // // // //         <View style={tw`flex-row justify-between items-center`}>
// // // // // //           <View>
// // // // // //             <Text style={tw`text-white text-xl font-bold`}>Audit Profile</Text>
// // // // // //             <Text style={tw`text-blue-100 text-sm`}>{branchName}</Text>
// // // // // //           </View>
// // // // // //           <TouchableOpacity onPress={() => navigation.goBack()}>
// // // // // //             <Ionicons name="close-circle" size={30} color="white" />
// // // // // //           </TouchableOpacity>
// // // // // //         </View>
// // // // // //       </LinearGradient>

// // // // // //       <ScrollView contentContainerStyle={tw`p-5`}>
// // // // // //         <InfoCard title="Institution" value={branchName} icon="business" />
// // // // // //         <View style={tw`flex-row justify-between mb-4`}>
// // // // // //           <DateCard title="Assigned" date={assignedDate} isSmall />
// // // // // //           <DateCard title="Deadline" date={deadline} isSmall />
// // // // // //         </View>

// // // // // //         <LocationCard
// // // // // //           location={locationText}
// // // // // //           isLoading={isFetchingLocation}
// // // // // //           clockIn={clockInTime}
// // // // // //           clockOut={clockOutTime}
// // // // // //         />

// // // // // //         <TouchableOpacity
// // // // // //           onPress={handleClockAction}
// // // // // //           style={tw`my-4 rounded-2xl overflow-hidden shadow-md`}
// // // // // //         >
// // // // // //           <LinearGradient
// // // // // //             colors={
// // // // // //               isClockedIn ? ["#F87171", "#B91C1B"] : ["#34D399", "#065F46"]
// // // // // //             }
// // // // // //             style={tw`py-4 items-center`}
// // // // // //           >
// // // // // //             <Text style={tw`text-white font-bold text-lg`}>
// // // // // //               {isClockedIn ? "CLOCK OUT" : "CLOCK IN"}
// // // // // //             </Text>
// // // // // //           </LinearGradient>
// // // // // //         </TouchableOpacity>

// // // // // //         <NotesCard
// // // // // //           value={notes}
// // // // // //           onChangeText={setNotes}
// // // // // //           selectedFile={auditFile}
// // // // // //           onFileSelect={setAuditFile}
// // // // // //           onFileRemove={() => setAuditFile(null)}
// // // // // //         />

// // // // // //         <TouchableOpacity
// // // // // //           onPress={submitFinalReport}
// // // // // //           disabled={isSubmitting}
// // // // // //           style={tw`bg-blue-900 py-4 rounded-2xl items-center mt-4 mb-12 shadow-lg ${isSubmitting ? "opacity-50" : ""}`}
// // // // // //         >
// // // // // //           {isSubmitting ? (
// // // // // //             <ActivityIndicator color="white" />
// // // // // //           ) : (
// // // // // //             <Text style={tw`text-white font-bold text-lg`}>
// // // // // //               SAVE ALL CHANGES
// // // // // //             </Text>
// // // // // //           )}
// // // // // //         </TouchableOpacity>
// // // // // //       </ScrollView>
// // // // // //     </SafeAreaView>
// // // // // //   );
// // // // // // };

// // // // // // export default AuditDetailScreen;

// // // // // import { Ionicons } from "@expo/vector-icons";
// // // // // import AsyncStorage from "@react-native-async-storage/async-storage";
// // // // // import { useNavigation, useRoute } from "@react-navigation/native";
// // // // // import axios from "axios";
// // // // // import { LinearGradient } from "expo-linear-gradient";
// // // // // import * as Location from "expo-location";
// // // // // import React, { useEffect, useState } from "react";
// // // // // import {
// // // // //   ActivityIndicator,
// // // // //   Alert,
// // // // //   Platform,
// // // // //   SafeAreaView,
// // // // //   ScrollView,
// // // // //   StatusBar,
// // // // //   Text,
// // // // //   TextInput,
// // // // //   TouchableOpacity,
// // // // //   View,
// // // // // } from "react-native";
// // // // // import tw from "twrnc";

// // // // // // Widgets
// // // // // import { DateCard } from "./widgets/DateCard";
// // // // // import { InfoCard } from "./widgets/InfoCard";
// // // // // import { LocationCard } from "./widgets/LocationCard";
// // // // // import { NotesCard } from "./widgets/NotesCard";

// // // // // const BASE_URL = "http://192.168.43.254:5000/api";

// // // // // const AuditDetailScreen = () => {
// // // // //   const route = useRoute<any>();
// // // // //   const navigation = useNavigation<any>();
// // // // //   const { auditId, branchName } = route.params || {};

// // // // //   const [assignedDate, setAssignedDate] = useState<string | null>(null);
// // // // //   const [deadline, setDeadline] = useState<string | null>(null);
// // // // //   const [locationText, setLocationText] = useState("Not captured");

// // // // //   const [isClockedIn, setIsClockedIn] = useState(false);
// // // // //   const [clockInTime, setClockInTime] = useState<string | null>(null);
// // // // //   const [clockOutTime, setClockOutTime] = useState<string | null>(null);

// // // // //   const [notes, setNotes] = useState("");
// // // // //   const [auditFile, setAuditFile] = useState<any>(null);

// // // // //   const [todoList, setTodoList] = useState<any[]>([]);
// // // // //   const [newTask, setNewTask] = useState("");
// // // // //   const [taskNote, setTaskNote] = useState("");

// // // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // // //   const [isInitialLoading, setIsInitialLoading] = useState(true);
// // // // //   const [isFetchingLocation, setIsFetchingLocation] = useState(false);

// // // // //   useEffect(() => {
// // // // //     const init = async () => {
// // // // //       await fetchAuditDetails();
// // // // //       await checkLocalClockStatus();
// // // // //     };
// // // // //     init();
// // // // //   }, []);

// // // // //   const checkLocalClockStatus = async () => {
// // // // //     try {
// // // // //       const savedIn = await AsyncStorage.getItem(`@clockIn_${auditId}`);
// // // // //       const savedOut = await AsyncStorage.getItem(`@clockOut_${auditId}`);
// // // // //       const savedLoc = await AsyncStorage.getItem(`@location_${auditId}`);

// // // // //       if (savedIn) setClockInTime(savedIn);
// // // // //       if (savedLoc) setLocationText(savedLoc);

// // // // //       if (savedOut) {
// // // // //         setClockOutTime(savedOut);
// // // // //         setIsClockedIn(false);
// // // // //       } else if (savedIn) {
// // // // //         setIsClockedIn(true);
// // // // //       }
// // // // //     } catch (e) {
// // // // //       console.log("Local storage error", e);
// // // // //     }
// // // // //   };

// // // // //   const fetchAuditDetails = async () => {
// // // // //     try {
// // // // //       const token = await AsyncStorage.getItem("userToken");
// // // // //       const res = await axios.get(`${BASE_URL}/universal-audits/get-all`, {
// // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // //       });
// // // // //       const audit = res.data.find((a: any) => a.id == auditId);

// // // // //       if (audit) {
// // // // //         setAssignedDate(audit.assigned_date?.split("T")[0]);
// // // // //         setDeadline(audit.deadline?.split("T")[0]);
// // // // //         if (audit.todos) {
// // // // //           const parsed =
// // // // //             typeof audit.todos === "string"
// // // // //               ? JSON.parse(audit.todos)
// // // // //               : audit.todos;
// // // // //           setTodoList(parsed || []);
// // // // //         }
// // // // //         if (audit.notes) setNotes(audit.notes);
// // // // //       }
// // // // //     } catch (err) {
// // // // //       console.log("Fetch error:", err);
// // // // //     } finally {
// // // // //       setIsInitialLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const handleClockAction = async () => {
// // // // //     const now = new Date().toLocaleTimeString("en-US", {
// // // // //       hour: "2-digit",
// // // // //       minute: "2-digit",
// // // // //       hour12: true,
// // // // //     });

// // // // //     if (!isClockedIn) {
// // // // //       setIsFetchingLocation(true);
// // // // //       try {
// // // // //         const { status } = await Location.requestForegroundPermissionsAsync();
// // // // //         if (status !== "granted") return Alert.alert("GPS permission denied");

// // // // //         const loc = await Location.getCurrentPositionAsync({});
// // // // //         let locName = `Lat: ${loc.coords.latitude.toFixed(4)}, Lng: ${loc.coords.longitude.toFixed(4)}`;

// // // // //         if (Platform.OS !== "web") {
// // // // //           const address = await Location.reverseGeocodeAsync(loc.coords);
// // // // //           if (address.length > 0) {
// // // // //             locName = `${address[0].name || ""}, ${address[0].city || ""}`;
// // // // //           }
// // // // //         }

// // // // //         await AsyncStorage.setItem(`@clockIn_${auditId}`, now);
// // // // //         await AsyncStorage.setItem(`@location_${auditId}`, locName);

// // // // //         setClockInTime(now);
// // // // //         setLocationText(locName);
// // // // //         setIsClockedIn(true);
// // // // //         Alert.alert("Clocked In", `Started at ${now}`);
// // // // //       } catch (err) {
// // // // //         Alert.alert("Error", "Could not capture location.");
// // // // //       } finally {
// // // // //         setIsFetchingLocation(false);
// // // // //       }
// // // // //     } else {
// // // // //       Alert.alert("Clock Out", "Do you want to clock out?", [
// // // // //         { text: "Cancel", style: "cancel" },
// // // // //         {
// // // // //           text: "Yes",
// // // // //           onPress: async () => {
// // // // //             await AsyncStorage.setItem(`@clockOut_${auditId}`, now);
// // // // //             setClockOutTime(now);
// // // // //             setIsClockedIn(false);
// // // // //           },
// // // // //         },
// // // // //       ]);
// // // // //     }
// // // // //   };

// // // // //   const handleAddTask = () => {
// // // // //     if (!newTask.trim()) return;
// // // // //     const newTodo = {
// // // // //       id: Date.now(),
// // // // //       title: newTask,
// // // // //       note: taskNote,
// // // // //       done: false,
// // // // //     };
// // // // //     setTodoList([...todoList, newTodo]);
// // // // //     setNewTask("");
// // // // //     setTaskNote("");
// // // // //   };

// // // // //   const toggleTask = (id: number) => {
// // // // //     setTodoList(
// // // // //       todoList.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
// // // // //     );
// // // // //   };

// // // // //   /* ---------------- FIXED SUBMIT LOGIC ---------------- */
// // // // //   const submitFinalReport = async () => {
// // // // //     if (!clockInTime) return Alert.alert("Wait", "Please clock in first.");

// // // // //     setIsSubmitting(true);
// // // // //     try {
// // // // //       const token = await AsyncStorage.getItem("userToken");
// // // // //       const userId = await AsyncStorage.getItem("userId");

// // // // //       const formData = new FormData();

// // // // //       // Text Fields
// // // // //       formData.append("notes", notes.trim());
// // // // //       formData.append("clockIn", clockInTime || "");
// // // // //       formData.append("clockOut", clockOutTime || "");
// // // // //       formData.append("locationName", locationText || "");
// // // // //       formData.append("progress", "100");
// // // // //       formData.append("status", "completed");
// // // // //       formData.append("userId", userId || "1");
// // // // //       formData.append("todos", JSON.stringify(todoList));

// // // // //       // PDF File Upload (Fixed Part)
// // // // //       if (auditFile) {
// // // // //         const fileUri =
// // // // //           Platform.OS === "android"
// // // // //             ? auditFile.uri
// // // // //             : auditFile.uri.replace("file://", "");

// // // // //         // FormData සඳහා Object එක නිවැරදිව සකස් කිරීම
// // // // //         const fileToUpload = {
// // // // //           uri: fileUri,
// // // // //           name: auditFile.name || `audit_${auditId}.pdf`,
// // // // //           type: "application/pdf",
// // // // //         };

// // // // //         // Backend එකේ upload.single('audit_pdf') නමට සමාන විය යුතුයි
// // // // //         formData.append("audit_pdf", fileToUpload as any);
// // // // //       }

// // // // //       const response = await fetch(
// // // // //         `${BASE_URL}/universal-audits/${auditId}/submit-report`,
// // // // //         {
// // // // //           method: "POST",
// // // // //           body: formData,
// // // // //           headers: {
// // // // //             Authorization: `Bearer ${token}`,
// // // // //             // වැදගත්: 'Content-Type' header එක මෙහිදී සඳහන් නොකරන්න
// // // // //           },
// // // // //         },
// // // // //       );

// // // // //       const result = await response.json();

// // // // //       if (result.success) {
// // // // //         Alert.alert("සාර්ථකයි", "දත්ත සහ වාර්තාව සාර්ථකව යොමු කරන ලදී.");
// // // // //         await AsyncStorage.multiRemove([
// // // // //           `@clockIn_${auditId}`,
// // // // //           `@clockOut_${auditId}`,
// // // // //           `@location_${auditId}`,
// // // // //         ]);
// // // // //         navigation.goBack();
// // // // //       } else {
// // // // //         Alert.alert("Error", result.error || "දත්ත සුරැකීම අසාර්ථකයි.");
// // // // //       }
// // // // //     } catch (err: any) {
// // // // //       console.log("Submit Error:", err);
// // // // //       Alert.alert("Error", "සර්වර් එක සමඟ සම්බන්ධ වීමට නොහැකි විය.");
// // // // //     } finally {
// // // // //       setIsSubmitting(false);
// // // // //     }
// // // // //   };

// // // // //   if (isInitialLoading)
// // // // //     return (
// // // // //       <ActivityIndicator style={tw`flex-1`} size="large" color="#1E40AF" />
// // // // //     );

// // // // //   return (
// // // // //     <SafeAreaView style={tw`flex-1 bg-gray-100`}>
// // // // //       <StatusBar barStyle="light-content" />
// // // // //       <LinearGradient
// // // // //         colors={["#38BDF8", "#1E40AF"]}
// // // // //         style={tw`px-4 pt-10 pb-6 rounded-b-3xl shadow-lg`}
// // // // //       >
// // // // //         <View style={tw`flex-row justify-between items-center`}>
// // // // //           <View>
// // // // //             <Text style={tw`text-white text-xl font-bold`}>Audit Profile</Text>
// // // // //             <Text style={tw`text-blue-100 text-sm`}>{branchName}</Text>
// // // // //           </View>
// // // // //           <TouchableOpacity onPress={() => navigation.goBack()}>
// // // // //             <Ionicons name="close-circle" size={30} color="white" />
// // // // //           </TouchableOpacity>
// // // // //         </View>
// // // // //       </LinearGradient>

// // // // //       <ScrollView contentContainerStyle={tw`p-5`}>
// // // // //         <InfoCard title="Institution" value={branchName} icon="business" />
// // // // //         <View style={tw`flex-row justify-between mb-4`}>
// // // // //           <DateCard title="Assigned" date={assignedDate} isSmall />
// // // // //           <DateCard title="Deadline" date={deadline} isSmall />
// // // // //         </View>

// // // // //         <LocationCard
// // // // //           location={locationText}
// // // // //           isLoading={isFetchingLocation}
// // // // //           clockIn={clockInTime}
// // // // //           clockOut={clockOutTime}
// // // // //         />

// // // // //         <TouchableOpacity
// // // // //           onPress={handleClockAction}
// // // // //           style={tw`my-4 rounded-2xl overflow-hidden shadow-md`}
// // // // //         >
// // // // //           <LinearGradient
// // // // //             colors={
// // // // //               isClockedIn ? ["#F87171", "#B91C1B"] : ["#34D399", "#065F46"]
// // // // //             }
// // // // //             style={tw`py-4 items-center`}
// // // // //           >
// // // // //             <Text style={tw`text-white font-bold text-lg`}>
// // // // //               {isClockedIn ? "CLOCK OUT" : "CLOCK IN"}
// // // // //             </Text>
// // // // //           </LinearGradient>
// // // // //         </TouchableOpacity>

// // // // //         <View
// // // // //           style={tw`bg-white p-4 rounded-2xl mb-4 border border-blue-50 shadow-sm`}
// // // // //         >
// // // // //           <Text style={tw`font-bold mb-3 text-blue-800`}>Daily Todo Tasks</Text>
// // // // //           <TextInput
// // // // //             value={newTask}
// // // // //             onChangeText={setNewTask}
// // // // //             placeholder="Enter Task"
// // // // //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// // // // //           />
// // // // //           <TextInput
// // // // //             value={taskNote}
// // // // //             onChangeText={setTaskNote}
// // // // //             placeholder="Add note for this task"
// // // // //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// // // // //           />
// // // // //           <TouchableOpacity
// // // // //             onPress={handleAddTask}
// // // // //             style={tw`bg-blue-600 py-3 rounded-xl items-center`}
// // // // //           >
// // // // //             <Text style={tw`text-white font-bold`}>ADD TASK</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>

// // // // //         {todoList.map((item) => (
// // // // //           <TouchableOpacity
// // // // //             key={item.id}
// // // // //             onPress={() => toggleTask(item.id)}
// // // // //             style={tw`bg-white p-3 rounded-xl mb-2 shadow-sm border-l-4 ${item.done ? "border-green-400" : "border-blue-400"}`}
// // // // //           >
// // // // //             <View style={tw`flex-row items-center`}>
// // // // //               <Ionicons
// // // // //                 name={item.done ? "checkbox" : "square-outline"}
// // // // //                 size={22}
// // // // //                 color={item.done ? "#22C55E" : "#6B7280"}
// // // // //               />
// // // // //               <View style={tw`ml-2 flex-1`}>
// // // // //                 <Text
// // // // //                   style={[
// // // // //                     tw`text-gray-800 font-medium`,
// // // // //                     item.done && {
// // // // //                       textDecorationLine: "line-through",
// // // // //                       color: "gray",
// // // // //                     },
// // // // //                   ]}
// // // // //                 >
// // // // //                   {item.title}
// // // // //                 </Text>
// // // // //                 {item.note && (
// // // // //                   <Text style={tw`text-gray-500 text-sm mt-1`}>
// // // // //                     {item.note}
// // // // //                   </Text>
// // // // //                 )}
// // // // //               </View>
// // // // //             </View>
// // // // //           </TouchableOpacity>
// // // // //         ))}

// // // // //         <View style={tw`h-0.5 bg-gray-300 my-6`} />

// // // // //         <NotesCard
// // // // //           value={notes}
// // // // //           onChangeText={setNotes}
// // // // //           selectedFile={auditFile}
// // // // //           onFileSelect={setAuditFile}
// // // // //           onFileRemove={() => setAuditFile(null)}
// // // // //         />

// // // // //         <TouchableOpacity
// // // // //           onPress={submitFinalReport}
// // // // //           disabled={isSubmitting}
// // // // //           style={tw`bg-blue-900 py-4 rounded-2xl items-center mt-4 mb-12 shadow-lg`}
// // // // //         >
// // // // //           {isSubmitting ? (
// // // // //             <ActivityIndicator color="white" />
// // // // //           ) : (
// // // // //             <Text style={tw`text-white font-bold text-lg`}>
// // // // //               SAVE ALL CHANGES
// // // // //             </Text>
// // // // //           )}
// // // // //         </TouchableOpacity>
// // // // //       </ScrollView>
// // // // //     </SafeAreaView>
// // // // //   );
// // // // // };

// // // // // export default AuditDetailScreen;

// // // // import { Ionicons } from "@expo/vector-icons";
// // // // import AsyncStorage from "@react-native-async-storage/async-storage";
// // // // import { useNavigation, useRoute } from "@react-navigation/native";
// // // // import axios from "axios";
// // // // import { LinearGradient } from "expo-linear-gradient";
// // // // import * as Location from "expo-location";
// // // // import React, { useEffect, useState } from "react";
// // // // import {
// // // //   ActivityIndicator,
// // // //   Alert,
// // // //   Platform,
// // // //   SafeAreaView,
// // // //   ScrollView,
// // // //   StatusBar,
// // // //   Text,
// // // //   TextInput,
// // // //   TouchableOpacity,
// // // //   View,
// // // // } from "react-native";
// // // // import tw from "twrnc";

// // // // // Widgets
// // // // import { DateCard } from "./widgets/DateCard";
// // // // import { InfoCard } from "./widgets/InfoCard";
// // // // import { LocationCard } from "./widgets/LocationCard";
// // // // import { NotesCard } from "./widgets/NotesCard";

// // // // const BASE_URL = "http://192.168.43.254:5000/api";

// // // // const AuditDetailScreen = () => {
// // // //   const route = useRoute<any>();
// // // //   const navigation = useNavigation<any>();
// // // //   const { auditId, branchName } = route.params || {};

// // // //   const [assignedDate, setAssignedDate] = useState<string | null>(null);
// // // //   const [deadline, setDeadline] = useState<string | null>(null);
// // // //   const [locationText, setLocationText] = useState("Not captured");

// // // //   const [isClockedIn, setIsClockedIn] = useState(false);
// // // //   const [clockInTime, setClockInTime] = useState<string | null>(null);
// // // //   const [clockOutTime, setClockOutTime] = useState<string | null>(null);

// // // //   // Notes ebong Todos default vabe khali (Resetting old data)
// // // //   const [notes, setNotes] = useState("");
// // // //   const [todoList, setTodoList] = useState<any[]>([]);

// // // //   const [auditFile, setAuditFile] = useState<any>(null);
// // // //   const [newTask, setNewTask] = useState("");
// // // //   const [taskNote, setTaskNote] = useState("");

// // // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // // //   const [isInitialLoading, setIsInitialLoading] = useState(true);
// // // //   const [isFetchingLocation, setIsFetchingLocation] = useState(false);

// // // //   useEffect(() => {
// // // //     const init = async () => {
// // // //       // Shudhu basic details fetch hobe, poratun notes ba todos noy
// // // //       await fetchBasicAuditDetails();
// // // //       await checkLocalClockStatus();
// // // //     };
// // // //     init();
// // // //   }, []);

// // // //   const checkLocalClockStatus = async () => {
// // // //     try {
// // // //       const savedIn = await AsyncStorage.getItem(`@clockIn_${auditId}`);
// // // //       const savedOut = await AsyncStorage.getItem(`@clockOut_${auditId}`);
// // // //       const savedLoc = await AsyncStorage.getItem(`@location_${auditId}`);

// // // //       if (savedIn) setClockInTime(savedIn);
// // // //       if (savedLoc) setLocationText(savedLoc);

// // // //       if (savedOut) {
// // // //         setClockOutTime(savedOut);
// // // //         setIsClockedIn(false);
// // // //       } else if (savedIn) {
// // // //         setIsClockedIn(true);
// // // //       }
// // // //     } catch (e) {
// // // //       console.log("Local storage error", e);
// // // //     }
// // // //   };

// // // //   const fetchBasicAuditDetails = async () => {
// // // //     try {
// // // //       const token = await AsyncStorage.getItem("userToken");
// // // //       const res = await axios.get(`${BASE_URL}/universal-audits/get-all`, {
// // // //         headers: { Authorization: `Bearer ${token}` },
// // // //       });
// // // //       const audit = res.data.find((a: any) => a.id == auditId);

// // // //       if (audit) {
// // // //         setAssignedDate(audit.assigned_date?.split("T")[0]);
// // // //         setDeadline(audit.deadline?.split("T")[0]);

// // // //         // Puraton Notes ebong Todos load hobe na (Data load korar logic remove kora hoyeche)
// // // //         setNotes("");
// // // //         setTodoList([]);
// // // //       }
// // // //     } catch (err) {
// // // //       console.log("Fetch error:", err);
// // // //     } finally {
// // // //       setIsInitialLoading(false);
// // // //     }
// // // //   };

// // // //   const handleClockAction = async () => {
// // // //     const now = new Date().toLocaleTimeString("en-US", {
// // // //       hour: "2-digit",
// // // //       minute: "2-digit",
// // // //       hour12: true,
// // // //     });

// // // //     if (!isClockedIn) {
// // // //       setIsFetchingLocation(true);
// // // //       try {
// // // //         const { status } = await Location.requestForegroundPermissionsAsync();
// // // //         if (status !== "granted") return Alert.alert("GPS permission denied");

// // // //         const loc = await Location.getCurrentPositionAsync({});
// // // //         let locName = `Lat: ${loc.coords.latitude.toFixed(4)}, Lng: ${loc.coords.longitude.toFixed(4)}`;

// // // //         if (Platform.OS !== "web") {
// // // //           const address = await Location.reverseGeocodeAsync(loc.coords);
// // // //           if (address.length > 0) {
// // // //             locName = `${address[0].name || ""}, ${address[0].city || ""}`;
// // // //           }
// // // //         }

// // // //         await AsyncStorage.setItem(`@clockIn_${auditId}`, now);
// // // //         await AsyncStorage.setItem(`@location_${auditId}`, locName);

// // // //         setClockInTime(now);
// // // //         setLocationText(locName);
// // // //         setIsClockedIn(true);
// // // //         Alert.alert("Clocked In", `Started at ${now}`);
// // // //       } catch (err) {
// // // //         Alert.alert("Error", "Could not capture location.");
// // // //       } finally {
// // // //         setIsFetchingLocation(false);
// // // //       }
// // // //     } else {
// // // //       Alert.alert("Clock Out", "Do you want to clock out?", [
// // // //         { text: "Cancel", style: "cancel" },
// // // //         {
// // // //           text: "Yes",
// // // //           onPress: async () => {
// // // //             await AsyncStorage.setItem(`@clockOut_${auditId}`, now);
// // // //             setClockOutTime(now);
// // // //             setIsClockedIn(false);
// // // //           },
// // // //         },
// // // //       ]);
// // // //     }
// // // //   };

// // // //   const handleAddTask = () => {
// // // //     if (!newTask.trim()) return;
// // // //     const newTodo = {
// // // //       id: Date.now(),
// // // //       title: newTask,
// // // //       note: taskNote,
// // // //       done: false,
// // // //     };
// // // //     setTodoList([...todoList, newTodo]);
// // // //     setNewTask("");
// // // //     setTaskNote("");
// // // //   };

// // // //   // Task Delete Function
// // // //   const deleteTask = (id: number) => {
// // // //     setTodoList(todoList.filter((t) => t.id !== id));
// // // //   };

// // // //   const toggleTask = (id: number) => {
// // // //     setTodoList(
// // // //       todoList.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
// // // //     );
// // // //   };

// // // //   const submitFinalReport = async () => {
// // // //     if (!clockInTime) return Alert.alert("Wait", "Please clock in first.");

// // // //     setIsSubmitting(true);
// // // //     try {
// // // //       const token = await AsyncStorage.getItem("userToken");
// // // //       const userId = await AsyncStorage.getItem("userId");

// // // //       const formData = new FormData();
// // // //       formData.append("notes", notes.trim());
// // // //       formData.append("clockIn", clockInTime || "");
// // // //       formData.append("clockOut", clockOutTime || "");
// // // //       formData.append("locationName", locationText || "");
// // // //       formData.append("progress", "100");
// // // //       formData.append("status", "completed");
// // // //       formData.append("userId", userId || "1");
// // // //       formData.append("todos", JSON.stringify(todoList));

// // // //       if (auditFile) {
// // // //         const fileUri = Platform.OS === "android" ? auditFile.uri : auditFile.uri.replace("file://", "");
// // // //         const filePayload = {
// // // //           uri: fileUri,
// // // //           name: auditFile.name || "report.pdf",
// // // //           type: "application/pdf",
// // // //         };
// // // //         formData.append("audit_pdf", filePayload as any);
// // // //       }

// // // //       const response = await fetch(
// // // //         `${BASE_URL}/universal-audits/${auditId}/submit-report`,
// // // //         {
// // // //           method: "POST",
// // // //           body: formData,
// // // //           headers: {
// // // //             Authorization: `Bearer ${token}`,
// // // //           },
// // // //         },
// // // //       );

// // // //       const result = await response.json();

// // // //       if (result.success) {
// // // //         Alert.alert("Successful", "Report submitted successfully.");
// // // //         await AsyncStorage.multiRemove([
// // // //           `@clockIn_${auditId}`,
// // // //           `@clockOut_${auditId}`,
// // // //           `@location_${auditId}`,
// // // //         ]);
// // // //         navigation.goBack();
// // // //       } else {
// // // //         Alert.alert("Error", result.error || "Submission failed.");
// // // //       }
// // // //     } catch (err: any) {
// // // //       console.log("Submit Error:", err.message);
// // // //       Alert.alert("Error", "Server connection failed.");
// // // //     } finally {
// // // //       setIsSubmitting(false);
// // // //     }
// // // //   };

// // // //   if (isInitialLoading)
// // // //     return <ActivityIndicator style={tw`flex-1`} size="large" color="#1E40AF" />;

// // // //   return (
// // // //     <SafeAreaView style={tw`flex-1 bg-gray-100`}>
// // // //       <StatusBar barStyle="light-content" />
// // // //       <LinearGradient colors={["#38BDF8", "#1E40AF"]} style={tw`px-4 pt-10 pb-6 rounded-b-3xl shadow-lg`}>
// // // //         <View style={tw`flex-row justify-between items-center`}>
// // // //           <View>
// // // //             <Text style={tw`text-white text-xl font-bold`}>Audit Profile</Text>
// // // //             <Text style={tw`text-blue-100 text-sm`}>{branchName}</Text>
// // // //           </View>
// // // //           <TouchableOpacity onPress={() => navigation.goBack()}>
// // // //             <Ionicons name="close-circle" size={30} color="white" />
// // // //           </TouchableOpacity>
// // // //         </View>
// // // //       </LinearGradient>

// // // //       <ScrollView contentContainerStyle={tw`p-5`}>
// // // //         <InfoCard title="Institution" value={branchName} icon="business" />
// // // //         <View style={tw`flex-row justify-between mb-4`}>
// // // //           <DateCard title="Assigned" date={assignedDate} isSmall />
// // // //           <DateCard title="Deadline" date={deadline} isSmall />
// // // //         </View>

// // // //         <LocationCard location={locationText} isLoading={isFetchingLocation} clockIn={clockInTime} clockOut={clockOutTime} />

// // // //         <TouchableOpacity onPress={handleClockAction} style={tw`my-4 rounded-2xl overflow-hidden shadow-md`}>
// // // //           <LinearGradient colors={isClockedIn ? ["#F87171", "#B91C1B"] : ["#34D399", "#065F46"]} style={tw`py-4 items-center`}>
// // // //             <Text style={tw`text-white font-bold text-lg`}>{isClockedIn ? "CLOCK OUT" : "CLOCK IN"}</Text>
// // // //           </LinearGradient>
// // // //         </TouchableOpacity>

// // // //         {/* Todo Tasks section */}
// // // //         <View style={tw`bg-white p-4 rounded-2xl mb-4 border border-blue-50 shadow-sm`}>
// // // //           <Text style={tw`font-bold mb-3 text-blue-800`}>Daily Todo Tasks</Text>
// // // //           <TextInput
// // // //             value={newTask}
// // // //             onChangeText={setNewTask}
// // // //             placeholder="Enter Task"
// // // //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// // // //           />
// // // //           <TextInput
// // // //             value={taskNote}
// // // //             onChangeText={setTaskNote}
// // // //             placeholder="Add note for this task"
// // // //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// // // //           />
// // // //           <TouchableOpacity onPress={handleAddTask} style={tw`bg-blue-600 py-3 rounded-xl items-center`}>
// // // //             <Text style={tw`text-white font-bold`}>ADD TASK</Text>
// // // //           </TouchableOpacity>
// // // //         </View>

// // // //         {todoList.map((item) => (
// // // //           <View key={item.id} style={tw`bg-white p-3 rounded-xl mb-2 shadow-sm border-l-4 ${item.done ? "border-green-400" : "border-blue-400"} flex-row items-center justify-between`}>
// // // //              <TouchableOpacity onPress={() => toggleTask(item.id)} style={tw`flex-row items-center flex-1`}>
// // // //               <Ionicons name={item.done ? "checkbox" : "square-outline"} size={22} color={item.done ? "#22C55E" : "#6B7280"} />
// // // //               <View style={tw`ml-2 flex-1`}>
// // // //                 <Text style={[tw`text-gray-800 font-medium`, item.done && { textDecorationLine: "line-through", color: "gray" }]}>
// // // //                   {item.title}
// // // //                 </Text>
// // // //                 {item.note && <Text style={tw`text-gray-500 text-sm`}>{item.note}</Text>}
// // // //               </View>
// // // //             </TouchableOpacity>

// // // //             {/* Delete Icon */}
// // // //             <TouchableOpacity onPress={() => deleteTask(item.id)} style={tw`ml-2 p-1`}>
// // // //               <Ionicons name="trash-outline" size={20} color="#EF4444" />
// // // //             </TouchableOpacity>
// // // //           </View>
// // // //         ))}

// // // //         <View style={tw`h-0.5 bg-gray-300 my-6`} />

// // // //         <NotesCard
// // // //           value={notes}
// // // //           onChangeText={setNotes}
// // // //           selectedFile={auditFile}
// // // //           onFileSelect={setAuditFile}
// // // //           onFileRemove={() => setAuditFile(null)}
// // // //         />

// // // //         <TouchableOpacity
// // // //           onPress={submitFinalReport}
// // // //           disabled={isSubmitting}
// // // //           style={tw`bg-blue-900 py-4 rounded-2xl items-center mt-4 mb-12 shadow-lg`}
// // // //         >
// // // //           {isSubmitting ? <ActivityIndicator color="white" /> : <Text style={tw`text-white font-bold text-lg`}>SAVE ALL CHANGES</Text>}
// // // //         </TouchableOpacity>
// // // //       </ScrollView>
// // // //     </SafeAreaView>
// // // //   );
// // // // };

// // // // export default AuditDetailScreen;

// // // import { Ionicons } from "@expo/vector-icons";
// // // import AsyncStorage from "@react-native-async-storage/async-storage";
// // // import { useNavigation, useRoute } from "@react-navigation/native";
// // // import axios from "axios";
// // // import { LinearGradient } from "expo-linear-gradient";
// // // import * as Location from "expo-location";
// // // import React, { useEffect, useState } from "react";
// // // import {
// // //   ActivityIndicator,
// // //   Alert,
// // //   Platform,
// // //   SafeAreaView,
// // //   ScrollView,
// // //   StatusBar,
// // //   Text,
// // //   TextInput,
// // //   TouchableOpacity,
// // //   View,
// // // } from "react-native";
// // // import tw from "twrnc";

// // // import { DateCard } from "./widgets/DateCard";
// // // import { InfoCard } from "./widgets/InfoCard";
// // // import { LocationCard } from "./widgets/LocationCard";
// // // import { NotesCard } from "./widgets/NotesCard";

// // // const BASE_URL = "http://192.168.43.254:5000/api";

// // // const AuditDetailScreen = () => {
// // //   const route = useRoute<any>();
// // //   const navigation = useNavigation<any>();
// // //   const { auditId, branchName } = route.params || {};

// // //   // States
// // //   const [assignedDate, setAssignedDate] = useState<string | null>(null);
// // //   const [deadline, setDeadline] = useState<string | null>(null);
// // //   const [locationText, setLocationText] = useState("Not captured");
// // //   const [isClockedIn, setIsClockedIn] = useState(false);
// // //   const [clockInTime, setClockInTime] = useState<string | null>(null);
// // //   const [clockOutTime, setClockOutTime] = useState<string | null>(null);

// // //   const [notes, setNotes] = useState("");
// // //   const [todoList, setTodoList] = useState<any[]>([]);
// // //   const [auditFile, setAuditFile] = useState<any>(null);
// // //   const [newTask, setNewTask] = useState("");
// // //   const [taskNote, setTaskNote] = useState("");

// // //   const [isSubmitting, setIsSubmitting] = useState(false);
// // //   const [isInitialLoading, setIsInitialLoading] = useState(true);
// // //   const [isFetchingLocation, setIsFetchingLocation] = useState(false);

// // //   useEffect(() => {
// // //     const init = async () => {
// // //       await fetchAuditDetails();
// // //       await checkLocalClockStatus();
// // //     };
// // //     init();
// // //   }, []);

// // //   const checkLocalClockStatus = async () => {
// // //     try {
// // //       const savedIn = await AsyncStorage.getItem(`@clockIn_${auditId}`);
// // //       const savedOut = await AsyncStorage.getItem(`@clockOut_${auditId}`);
// // //       const savedLoc = await AsyncStorage.getItem(`@location_${auditId}`);

// // //       if (savedIn) setClockInTime(savedIn);
// // //       if (savedLoc) setLocationText(savedLoc);

// // //       if (savedOut) {
// // //         setClockOutTime(savedOut);
// // //         setIsClockedIn(false);
// // //       } else if (savedIn) {
// // //         setIsClockedIn(true);
// // //       }
// // //     } catch (e) {
// // //       console.log("Local storage error", e);
// // //     }
// // //   };

// // //   const fetchAuditDetails = async () => {
// // //     try {
// // //       const token = await AsyncStorage.getItem("userToken");
// // //       const res = await axios.get(`${BASE_URL}/universal-audits/get-all`, {
// // //         headers: { Authorization: `Bearer ${token}` },
// // //       });
// // //       const audit = res.data.find((a: any) => a.id == auditId);

// // //       if (audit) {
// // //         setAssignedDate(audit.assigned_date?.split("T")[0]);
// // //         setDeadline(audit.deadline?.split("T")[0]);

// // //         setNotes("");

// // //         if (audit.todos) {
// // //           const parsed =
// // //             typeof audit.todos === "string"
// // //               ? JSON.parse(audit.todos)
// // //               : audit.todos;
// // //           setTodoList(parsed || []);
// // //         }
// // //       }
// // //     } catch (err) {
// // //       console.log("Fetch error:", err);
// // //     } finally {
// // //       setIsInitialLoading(false);
// // //     }
// // //   };

// // //   // Clock In/Out Functionality
// // //   const handleClockAction = async () => {
// // //     const now = new Date().toLocaleTimeString("en-US", {
// // //       hour: "2-digit",
// // //       minute: "2-digit",
// // //       hour12: true,
// // //     });

// // //     if (!isClockedIn) {
// // //       setIsFetchingLocation(true);
// // //       try {
// // //         const { status } = await Location.requestForegroundPermissionsAsync();
// // //         if (status !== "granted") return Alert.alert("GPS permission denied");

// // //         const loc = await Location.getCurrentPositionAsync({});
// // //         let locName = `Lat: ${loc.coords.latitude.toFixed(4)}, Lng: ${loc.coords.longitude.toFixed(4)}`;

// // //         if (Platform.OS !== "web") {
// // //           const address = await Location.reverseGeocodeAsync(loc.coords);
// // //           if (address.length > 0) {
// // //             locName = `${address[0].name || ""}, ${address[0].city || ""}, ${address[0].region || ""}`;
// // //           }
// // //         }

// // //         await AsyncStorage.setItem(`@clockIn_${auditId}`, now);
// // //         await AsyncStorage.setItem(`@location_${auditId}`, locName);

// // //         setClockInTime(now);
// // //         setLocationText(locName);
// // //         setIsClockedIn(true);
// // //         Alert.alert("Clocked In", `Work Start: ${now}`);
// // //       } catch (err) {
// // //         Alert.alert("Error", "Cannot Get Location .");
// // //       } finally {
// // //         setIsFetchingLocation(false);
// // //       }
// // //     } else {
// // //       Alert.alert("Clock Out", "Work End?", [
// // //         { text: "No", style: "cancel" },
// // //         {
// // //           text: "Yes",
// // //           onPress: async () => {
// // //             await AsyncStorage.setItem(`@clockOut_${auditId}`, now);
// // //             setClockOutTime(now);
// // //             setIsClockedIn(false);
// // //           },
// // //         },
// // //       ]);
// // //     }
// // //   };

// // //   // Todo Functions
// // //   const handleAddTask = () => {
// // //     if (!newTask.trim()) return;
// // //     const newTodo = {
// // //       id: Date.now(),
// // //       title: newTask,
// // //       note: taskNote,
// // //       done: false,
// // //     };
// // //     setTodoList([...todoList, newTodo]);
// // //     setNewTask("");
// // //     setTaskNote("");
// // //   };

// // //   const deleteTask = (id: number) => {
// // //     setTodoList(todoList.filter((t) => t.id !== id));
// // //   };

// // //   const clearTaskNote = (id: number) => {
// // //     setTodoList(todoList.map((t) => (t.id === id ? { ...t, note: "" } : t)));
// // //   };

// // //   const toggleTask = (id: number) => {
// // //     setTodoList(
// // //       todoList.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
// // //     );
// // //   };

// // //   const submitFinalReport = async () => {
// // //     if (!clockInTime) return Alert.alert("Alert", "Please Clock-In .");

// // //     setIsSubmitting(true);
// // //     try {
// // //       const token = await AsyncStorage.getItem("userToken");
// // //       const userId = await AsyncStorage.getItem("userId");

// // //       const formData = new FormData();
// // //       formData.append("notes", notes.trim());
// // //       formData.append("clockIn", clockInTime || "");
// // //       formData.append("clockOut", clockOutTime || "");
// // //       formData.append("locationName", locationText || "");
// // //       formData.append("progress", "100");
// // //       formData.append("status", "completed");
// // //       formData.append("userId", userId || "1");
// // //       formData.append("todos", JSON.stringify(todoList));

// // //       if (auditFile) {
// // //         const fileUri =
// // //           Platform.OS === "android"
// // //             ? auditFile.uri
// // //             : auditFile.uri.replace("file://", "");
// // //         formData.append("audit_pdf", {
// // //           uri: fileUri,
// // //           name: auditFile.name || "report.pdf",
// // //           type: "application/pdf",
// // //         } as any);
// // //       }

// // //       const response = await fetch(
// // //         `${BASE_URL}/universal-audits/${auditId}/submit-report`,
// // //         {
// // //           method: "POST",
// // //           body: formData,
// // //           headers: { Authorization: `Bearer ${token}` },
// // //         },
// // //       );

// // //       const result = await response.json();
// // //       if (result.success) {
// // //         Alert.alert("Success", "Data Upload Success.");
// // //         await AsyncStorage.multiRemove([
// // //           `@clockIn_${auditId}`,
// // //           `@clockOut_${auditId}`,
// // //           `@location_${auditId}`,
// // //         ]);
// // //         navigation.goBack();
// // //       } else {
// // //         Alert.alert("Unsuccess", result.error || "Submission error");
// // //       }
// // //     } catch (err: any) {
// // //       Alert.alert("Error", "Server Connection Error.");
// // //     } finally {
// // //       setIsSubmitting(false);
// // //     }
// // //   };

// // //   if (isInitialLoading)
// // //     return (
// // //       <ActivityIndicator style={tw`flex-1`} size="large" color="#1E40AF" />
// // //     );

// // //   return (
// // //     <SafeAreaView style={tw`flex-1 bg-gray-100`}>
// // //       <StatusBar barStyle="light-content" />
// // //       <LinearGradient
// // //         colors={["#38BDF8", "#1E40AF"]}
// // //         style={tw`px-4 pt-10 pb-6 rounded-b-3xl shadow-lg`}
// // //       >
// // //         <View style={tw`flex-row justify-between items-center`}>
// // //           <View>
// // //             <Text style={tw`text-white text-xl font-bold`}>Audit Profile</Text>
// // //             <Text style={tw`text-blue-100 text-sm`}>{branchName}</Text>
// // //           </View>
// // //           <TouchableOpacity onPress={() => navigation.goBack()}>
// // //             <Ionicons name="close-circle" size={30} color="white" />
// // //           </TouchableOpacity>
// // //         </View>
// // //       </LinearGradient>

// // //       <ScrollView contentContainerStyle={tw`p-5`}>
// // //         <InfoCard title="Institution" value={branchName} icon="business" />

// // //         <View style={tw`flex-row justify-between mb-4`}>
// // //           <DateCard title="Assigned" date={assignedDate} isSmall />
// // //           <DateCard title="Deadline" date={deadline} isSmall />
// // //         </View>

// // //         <LocationCard
// // //           location={locationText}
// // //           isLoading={isFetchingLocation}
// // //           clockIn={clockInTime}
// // //           clockOut={clockOutTime}
// // //         />

// // //         <TouchableOpacity
// // //           onPress={handleClockAction}
// // //           style={tw`my-4 rounded-2xl overflow-hidden shadow-md`}
// // //         >
// // //           <LinearGradient
// // //             colors={
// // //               isClockedIn ? ["#F87171", "#B91C1B"] : ["#34D399", "#065F46"]
// // //             }
// // //             style={tw`py-4 items-center`}
// // //           >
// // //             <Text style={tw`text-white font-bold text-lg`}>
// // //               {isClockedIn ? "CLOCK OUT" : "CLOCK IN"}
// // //             </Text>
// // //           </LinearGradient>
// // //         </TouchableOpacity>

// // //         {/* Todo Tasks section */}
// // //         <View
// // //           style={tw`bg-white p-4 rounded-2xl mb-4 border border-blue-50 shadow-sm`}
// // //         >
// // //           <Text style={tw`font-bold mb-3 text-blue-800`}>Daily Todo Tasks</Text>
// // //           <TextInput
// // //             value={newTask}
// // //             onChangeText={setNewTask}
// // //             placeholder="Enter Task"
// // //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// // //           />
// // //           <TextInput
// // //             value={taskNote}
// // //             onChangeText={setTaskNote}
// // //             placeholder="Add note for this task"
// // //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// // //           />
// // //           <TouchableOpacity
// // //             onPress={handleAddTask}
// // //             style={tw`bg-blue-600 py-3 rounded-xl items-center`}
// // //           >
// // //             <Text style={tw`text-white font-bold`}>ADD TASK</Text>
// // //           </TouchableOpacity>
// // //         </View>

// // //         {todoList.map((item) => (
// // //           <View
// // //             key={item.id}
// // //             style={tw`bg-white p-3 rounded-xl mb-2 shadow-sm border-l-4 ${item.done ? "border-green-400" : "border-blue-400"} flex-row items-center`}
// // //           >
// // //             <TouchableOpacity
// // //               onPress={() => toggleTask(item.id)}
// // //               style={tw`flex-row items-center flex-1`}
// // //             >
// // //               <Ionicons
// // //                 name={item.done ? "checkbox" : "square-outline"}
// // //                 size={22}
// // //                 color={item.done ? "#22C55E" : "#6B7280"}
// // //               />
// // //               <View style={tw`ml-2 flex-1`}>
// // //                 <Text
// // //                   style={[
// // //                     tw`text-gray-800 font-medium`,
// // //                     item.done && {
// // //                       textDecorationLine: "line-through",
// // //                       color: "gray",
// // //                     },
// // //                   ]}
// // //                 >
// // //                   {item.title}
// // //                 </Text>
// // //                 {item.note ? (
// // //                   <View style={tw`flex-row items-center mt-1`}>
// // //                     <Text style={tw`text-gray-500 text-xs flex-1 italic`}>
// // //                       {item.note}
// // //                     </Text>
// // //                     <TouchableOpacity onPress={() => clearTaskNote(item.id)}>
// // //                       <Ionicons
// // //                         name="close-circle-outline"
// // //                         size={16}
// // //                         color="#9CA3AF"
// // //                       />
// // //                     </TouchableOpacity>
// // //                   </View>
// // //                 ) : null}
// // //               </View>
// // //             </TouchableOpacity>
// // //             <TouchableOpacity
// // //               onPress={() => deleteTask(item.id)}
// // //               style={tw`ml-3 p-1`}
// // //             >
// // //               <Ionicons name="trash-outline" size={20} color="#EF4444" />
// // //             </TouchableOpacity>
// // //           </View>
// // //         ))}

// // //         <View style={tw`h-0.5 bg-gray-300 my-6`} />

// // //         <NotesCard
// // //           value={notes}
// // //           onChangeText={setNotes}
// // //           selectedFile={auditFile}
// // //           onFileSelect={setAuditFile}
// // //           onFileRemove={() => setAuditFile(null)}
// // //         />

// // //         <TouchableOpacity
// // //           onPress={submitFinalReport}
// // //           disabled={isSubmitting}
// // //           style={tw`bg-blue-600 py-4 rounded-2xl items-center mt-4 mb-12 shadow-lg`}
// // //         >
// // //           {isSubmitting ? (
// // //             <ActivityIndicator color="white" />
// // //           ) : (
// // //             <Text style={tw`text-white font-bold text-lg`}>SUBMIT</Text>
// // //           )}
// // //         </TouchableOpacity>
// // //       </ScrollView>
// // //     </SafeAreaView>
// // //   );
// // // };

// // // export default AuditDetailScreen;

// // import { Ionicons } from "@expo/vector-icons";
// // import AsyncStorage from "@react-native-async-storage/async-storage";
// // import { useNavigation, useRoute } from "@react-navigation/native";
// // import axios from "axios";
// // import { LinearGradient } from "expo-linear-gradient";
// // import * as Location from "expo-location";
// // import React, { useEffect, useState } from "react";
// // import {
// //   ActivityIndicator,
// //   Alert,
// //   Platform,
// //   SafeAreaView,
// //   ScrollView,
// //   StatusBar,
// //   Text,
// //   TextInput,
// //   TouchableOpacity,
// //   View,
// // } from "react-native";
// // import tw from "twrnc";

// // import { DateCard } from "./widgets/DateCard";
// // import { InfoCard } from "./widgets/InfoCard";
// // // import { LocationCard } from "./widgets/LocationCard"; // අවශ්‍ය නැති නිසා comment කළ හැක
// // import { NotesCard } from "./widgets/NotesCard";

// // const BASE_URL = "http://192.168.43.254:5000/api";

// // const AuditDetailScreen = () => {
// //   const route = useRoute<any>();
// //   const navigation = useNavigation<any>();
// //   const { auditId, branchName } = route.params || {};

// //   // States
// //   const [assignedDate, setAssignedDate] = useState<string | null>(null);
// //   const [deadline, setDeadline] = useState<string | null>(null);
// //   const [locationText, setLocationText] = useState("Not captured");
// //   const [isClockedIn, setIsClockedIn] = useState(false);
// //   const [clockInTime, setClockInTime] = useState<string | null>(null);
// //   const [clockOutTime, setClockOutTime] = useState<string | null>(null);

// //   const [notes, setNotes] = useState("");
// //   const [todoList, setTodoList] = useState<any[]>([]);
// //   const [auditFile, setAuditFile] = useState<any>(null);
// //   const [newTask, setNewTask] = useState("");
// //   const [taskNote, setTaskNote] = useState("");

// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [isInitialLoading, setIsInitialLoading] = useState(true);
// //   const [isFetchingLocation, setIsFetchingLocation] = useState(false);

// //   useEffect(() => {
// //     const init = async () => {
// //       await fetchAuditDetails();
// //       await checkLocalClockStatus();
// //     };
// //     init();
// //   }, []);

// //   const checkLocalClockStatus = async () => {
// //     try {
// //       const savedIn = await AsyncStorage.getItem(`@clockIn_${auditId}`);
// //       const savedOut = await AsyncStorage.getItem(`@clockOut_${auditId}`);
// //       const savedLoc = await AsyncStorage.getItem(`@location_${auditId}`);

// //       if (savedIn) setClockInTime(savedIn);
// //       if (savedLoc) setLocationText(savedLoc);

// //       if (savedOut) {
// //         setClockOutTime(savedOut);
// //         setIsClockedIn(false);
// //       } else if (savedIn) {
// //         setIsClockedIn(true);
// //       }
// //     } catch (e) {
// //       console.log("Local storage error", e);
// //     }
// //   };

// //   const fetchAuditDetails = async () => {
// //     try {
// //       const token = await AsyncStorage.getItem("userToken");
// //       const res = await axios.get(`${BASE_URL}/universal-audits/get-all`, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       const audit = res.data.find((a: any) => a.id == auditId);

// //       if (audit) {
// //         setAssignedDate(audit.assigned_date?.split("T")[0]);
// //         setDeadline(audit.deadline?.split("T")[0]);
// //         setNotes("");

// //         if (audit.todos) {
// //           const parsed =
// //             typeof audit.todos === "string"
// //               ? JSON.parse(audit.todos)
// //               : audit.todos;
// //           setTodoList(parsed || []);
// //         }
// //       }
// //     } catch (err) {
// //       console.log("Fetch error:", err);
// //     } finally {
// //       setIsInitialLoading(false);
// //     }
// //   };

// //   const handleClockAction = async () => {
// //     const now = new Date().toLocaleTimeString("en-US", {
// //       hour: "2-digit",
// //       minute: "2-digit",
// //       hour12: true,
// //     });

// //     if (!isClockedIn) {
// //       setIsFetchingLocation(true);
// //       try {
// //         const { status } = await Location.requestForegroundPermissionsAsync();
// //         if (status !== "granted") return Alert.alert("GPS permission denied");

// //         const loc = await Location.getCurrentPositionAsync({});
// //         let locName = `Lat: ${loc.coords.latitude.toFixed(4)}, Lng: ${loc.coords.longitude.toFixed(4)}`;

// //         if (Platform.OS !== "web") {
// //           const address = await Location.reverseGeocodeAsync(loc.coords);
// //           if (address.length > 0) {
// //             locName = `${address[0].name || ""}, ${address[0].city || ""}, ${address[0].region || ""}`;
// //           }
// //         }

// //         await AsyncStorage.setItem(`@clockIn_${auditId}`, now);
// //         await AsyncStorage.setItem(`@location_${auditId}`, locName);

// //         setClockInTime(now);
// //         setLocationText(locName);
// //         setIsClockedIn(true);
// //         Alert.alert("Clocked In", `Work Start: ${now}`);
// //       } catch (err) {
// //         Alert.alert("Error", "Cannot Get Location .");
// //       } finally {
// //         setIsFetchingLocation(false);
// //       }
// //     } else {
// //       Alert.alert("Clock Out", "Work End?", [
// //         { text: "No", style: "cancel" },
// //         {
// //           text: "Yes",
// //           onPress: async () => {
// //             await AsyncStorage.setItem(`@clockOut_${auditId}`, now);
// //             setClockOutTime(now);
// //             setIsClockedIn(false);
// //           },
// //         },
// //       ]);
// //     }
// //   };

// //   const handleAddTask = () => {
// //     if (!newTask.trim()) return;
// //     const newTodo = {
// //       id: Date.now(),
// //       title: newTask,
// //       note: taskNote,
// //       done: false,
// //     };
// //     setTodoList([...todoList, newTodo]);
// //     setNewTask("");
// //     setTaskNote("");
// //   };

// //   const deleteTask = (id: number) => {
// //     setTodoList(todoList.filter((t) => t.id !== id));
// //   };

// //   const clearTaskNote = (id: number) => {
// //     setTodoList(todoList.map((t) => (t.id === id ? { ...t, note: "" } : t)));
// //   };

// //   const toggleTask = (id: number) => {
// //     setTodoList(
// //       todoList.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
// //     );
// //   };

// //   const submitFinalReport = async () => {
// //     if (!clockInTime) return Alert.alert("Alert", "Please Clock-In .");

// //     setIsSubmitting(true);
// //     try {
// //       const token = await AsyncStorage.getItem("userToken");
// //       const userId = await AsyncStorage.getItem("userId");

// //       const formData = new FormData();
// //       formData.append("notes", notes.trim());
// //       formData.append("clockIn", clockInTime || "");
// //       formData.append("clockOut", clockOutTime || "");
// //       formData.append("locationName", locationText || "");
// //       formData.append("progress", "100");
// //       formData.append("status", "completed");
// //       formData.append("userId", userId || "1");
// //       formData.append("todos", JSON.stringify(todoList));

// //       if (auditFile) {
// //         const fileUri =
// //           Platform.OS === "android"
// //             ? auditFile.uri
// //             : auditFile.uri.replace("file://", "");
// //         formData.append("audit_pdf", {
// //           uri: fileUri,
// //           name: auditFile.name || "report.pdf",
// //           type: "application/pdf",
// //         } as any);
// //       }

// //       const response = await fetch(
// //         `${BASE_URL}/universal-audits/${auditId}/submit-report`,
// //         {
// //           method: "POST",
// //           body: formData,
// //           headers: { Authorization: `Bearer ${token}` },
// //         },
// //       );

// //       const result = await response.json();
// //       if (result.success) {
// //         Alert.alert("Success", "Data Upload Success.");
// //         await AsyncStorage.multiRemove([
// //           `@clockIn_${auditId}`,
// //           `@clockOut_${auditId}`,
// //           `@location_${auditId}`,
// //         ]);
// //         navigation.goBack();
// //       } else {
// //         Alert.alert("Unsuccess", result.error || "Submission error");
// //       }
// //     } catch (err: any) {
// //       Alert.alert("Error", "Server Connection Error.");
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   if (isInitialLoading)
// //     return (
// //       <ActivityIndicator style={tw`flex-1`} size="large" color="#1E40AF" />
// //     );

// //   return (
// //     <SafeAreaView style={tw`flex-1 bg-gray-100`}>
// //       <StatusBar barStyle="light-content" />
// //       <LinearGradient
// //         colors={["#38BDF8", "#1E40AF"]}
// //         style={tw`px-4 pt-10 pb-6 rounded-b-3xl shadow-lg`}
// //       >
// //         <View style={tw`flex-row justify-between items-center`}>
// //           <View>
// //             <Text style={tw`text-white text-xl font-bold`}>Audit Profile</Text>
// //             <Text style={tw`text-blue-100 text-sm`}>{branchName}</Text>
// //           </View>
// //           <TouchableOpacity onPress={() => navigation.goBack()}>
// //             <Ionicons name="close-circle" size={30} color="white" />
// //           </TouchableOpacity>
// //         </View>
// //       </LinearGradient>

// //       <ScrollView contentContainerStyle={tw`p-5`}>
// //         <InfoCard title="Institution" value={branchName} icon="business" />

// //         <View style={tw`flex-row justify-between mb-4`}>
// //           <DateCard title="Assigned" date={assignedDate} isSmall />
// //           <DateCard title="Deadline" date={deadline} isSmall />
// //         </View>

// //         {/* --- LocationCard එක මෙතැනින් ඉවත් කරන ලදී --- */}

// //         <TouchableOpacity
// //           onPress={handleClockAction}
// //           style={tw`my-4 rounded-2xl overflow-hidden shadow-md`}
// //         >
// //           <LinearGradient
// //             colors={
// //               isClockedIn ? ["#F87171", "#B91C1B"] : ["#34D399", "#065F46"]
// //             }
// //             style={tw`py-4 items-center`}
// //           >
// //             {isFetchingLocation ? (
// //               <ActivityIndicator color="white" />
// //             ) : (
// //               <Text style={tw`text-white font-bold text-lg`}>
// //                 {isClockedIn ? "CLOCK OUT" : "CLOCK IN"}
// //               </Text>
// //             )}
// //           </LinearGradient>
// //         </TouchableOpacity>

// //         {/* Todo Tasks section */}
// //         <View
// //           style={tw`bg-white p-4 rounded-2xl mb-4 border border-blue-50 shadow-sm`}
// //         >
// //           <Text style={tw`font-bold mb-3 text-blue-800`}>Daily Todo Tasks</Text>
// //           <TextInput
// //             value={newTask}
// //             onChangeText={setNewTask}
// //             placeholder="Enter Task"
// //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// //           />
// //           <TextInput
// //             value={taskNote}
// //             onChangeText={setTaskNote}
// //             placeholder="Add note for this task"
// //             style={tw`border border-gray-200 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
// //           />
// //           <TouchableOpacity
// //             onPress={handleAddTask}
// //             style={tw`bg-blue-600 py-3 rounded-xl items-center`}
// //           >
// //             <Text style={tw`text-white font-bold`}>ADD TASK</Text>
// //           </TouchableOpacity>
// //         </View>

// //         {todoList.map((item) => (
// //           <View
// //             key={item.id}
// //             style={tw`bg-white p-3 rounded-xl mb-2 shadow-sm border-l-4 ${item.done ? "border-green-400" : "border-blue-400"} flex-row items-center`}
// //           >
// //             <TouchableOpacity
// //               onPress={() => toggleTask(item.id)}
// //               style={tw`flex-row items-center flex-1`}
// //             >
// //               <Ionicons
// //                 name={item.done ? "checkbox" : "square-outline"}
// //                 size={22}
// //                 color={item.done ? "#22C55E" : "#6B7280"}
// //               />
// //               <View style={tw`ml-2 flex-1`}>
// //                 <Text
// //                   style={[
// //                     tw`text-gray-800 font-medium`,
// //                     item.done && {
// //                       textDecorationLine: "line-through",
// //                       color: "gray",
// //                     },
// //                   ]}
// //                 >
// //                   {item.title}
// //                 </Text>
// //                 {item.note ? (
// //                   <View style={tw`flex-row items-center mt-1`}>
// //                     <Text style={tw`text-gray-500 text-xs flex-1 italic`}>
// //                       {item.note}
// //                     </Text>
// //                     <TouchableOpacity onPress={() => clearTaskNote(item.id)}>
// //                       <Ionicons
// //                         name="close-circle-outline"
// //                         size={16}
// //                         color="#9CA3AF"
// //                       />
// //                     </TouchableOpacity>
// //                   </View>
// //                 ) : null}
// //               </View>
// //             </TouchableOpacity>
// //             <TouchableOpacity
// //               onPress={() => deleteTask(item.id)}
// //               style={tw`ml-3 p-1`}
// //             >
// //               <Ionicons name="trash-outline" size={20} color="#EF4444" />
// //             </TouchableOpacity>
// //           </View>
// //         ))}

// //         <View style={tw`h-0.5 bg-gray-300 my-6`} />

// //         <NotesCard
// //           value={notes}
// //           onChangeText={setNotes}
// //           selectedFile={auditFile}
// //           onFileSelect={setAuditFile}
// //           onFileRemove={() => setAuditFile(null)}
// //         />

// //         <TouchableOpacity
// //           onPress={submitFinalReport}
// //           disabled={isSubmitting}
// //           style={tw`bg-blue-600 py-4 rounded-2xl items-center mt-4 mb-12 shadow-lg`}
// //         >
// //           {isSubmitting ? (
// //             <ActivityIndicator color="white" />
// //           ) : (
// //             <Text style={tw`text-white font-bold text-lg`}>SUBMIT</Text>
// //           )}
// //         </TouchableOpacity>
// //       </ScrollView>
// //     </SafeAreaView>
// //   );
// // };

// // export default AuditDetailScreen;
// import { Ionicons } from "@expo/vector-icons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import axios from "axios";
// import { LinearGradient } from "expo-linear-gradient";
// import * as Location from "expo-location";
// import React, { useEffect, useState } from "react";
// import {
//   ActivityIndicator,
//   Alert,
//   Platform,
//   ScrollView,
//   StatusBar,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import tw from "twrnc";

// import { DateCard } from "./widgets/DateCard";
// import { InfoCard } from "./widgets/InfoCard";
// import { NotesCard } from "./widgets/NotesCard";

// const BASE_URL = "http://192.168.43.254:5000/api";

// const AuditDetailScreen = () => {
//   const route = useRoute<any>();
//   const navigation = useNavigation<any>();
//   const { auditId, branchName } = route.params || {};

//   const [assignedDate, setAssignedDate] = useState<string | null>(null);
//   const [deadline, setDeadline] = useState<string | null>(null);
//   const [locationName, setLocationName] = useState("");
//   const [isClockedIn, setIsClockedIn] = useState(false);
//   const [clockInTime, setClockInTime] = useState<string | null>(null);
//   const [clockHistory, setClockHistory] = useState<
//     { in: string; out: string }[]
//   >([]);

//   const [notes, setNotes] = useState("");
//   const [todoList, setTodoList] = useState<any[]>([]);
//   const [auditFile, setAuditFile] = useState<any>(null);
//   const [newTask, setNewTask] = useState("");
//   const [taskNote, setTaskNote] = useState("");

//   const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isInitialLoading, setIsInitialLoading] = useState(true);
//   const [isFetchingLocation, setIsFetchingLocation] = useState(false);

//   useEffect(() => {
//     const init = async () => {
//       await fetchAuditDetails();
//       await checkLocalClockStatus();
//     };
//     init();
//   }, []);

//   const checkLocalClockStatus = async () => {
//     try {
//       const savedIn = await AsyncStorage.getItem(`@clockIn_${auditId}`);
//       const savedHistory = await AsyncStorage.getItem(
//         `@clockHistory_${auditId}`,
//       );
//       if (savedIn) {
//         setClockInTime(savedIn);
//         setIsClockedIn(true);
//       }
//       if (savedHistory) setClockHistory(JSON.parse(savedHistory));
//     } catch (e) {
//       console.log("Storage error", e);
//     }
//   };

//   const fetchAuditDetails = async () => {
//     try {
//       const token = await AsyncStorage.getItem("userToken");
//       const res = await axios.get(`${BASE_URL}/universal-audits/get-all`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const audit = res.data.find((a: any) => a.id == auditId);
//       if (audit) {
//         setAssignedDate(audit.assigned_date?.split("T")[0]);
//         setDeadline(audit.deadline?.split("T")[0]);
//         if (audit.notes) setNotes(audit.notes);
//         if (audit.todos) {
//           const parsed =
//             typeof audit.todos === "string"
//               ? JSON.parse(audit.todos)
//               : audit.todos;
//           setTodoList(parsed || []);
//         }
//       }
//     } catch (err) {
//       console.log("Fetch error:", err);
//     } finally {
//       setIsInitialLoading(false);
//     }
//   };

//   const handleClockAction = async () => {
//     const now = new Date().toLocaleTimeString("en-US", {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     });

//     if (!isClockedIn) {
//       setIsFetchingLocation(true);
//       try {
//         const { status } = await Location.requestForegroundPermissionsAsync();
//         if (status !== "granted") return Alert.alert("Permission denied");
//         const loc = await Location.getCurrentPositionAsync({});
//         setLocationName(
//           `Lat: ${loc.coords.latitude.toFixed(4)}, Lng: ${loc.coords.longitude.toFixed(4)}`,
//         );

//         await AsyncStorage.setItem(`@clockIn_${auditId}`, now);
//         setClockInTime(now);
//         setIsClockedIn(true);
//       } catch (err) {
//         Alert.alert("Error", "Location failed.");
//       } finally {
//         setIsFetchingLocation(false);
//       }
//     } else {
//       Alert.alert("Clock Out", "End session?", [
//         { text: "No" },
//         {
//           text: "Yes",
//           onPress: async () => {
//             const newHistory = [
//               ...clockHistory,
//               { in: clockInTime!, out: now },
//             ];
//             await AsyncStorage.setItem(
//               `@clockHistory_${auditId}`,
//               JSON.stringify(newHistory),
//             );
//             await AsyncStorage.removeItem(`@clockIn_${auditId}`);
//             setClockHistory(newHistory);
//             setClockInTime(null);
//             setIsClockedIn(false);
//           },
//         },
//       ]);
//     }
//   };

//   const handleAddOrUpdateTask = () => {
//     if (!newTask.trim()) return;
//     if (editingTaskId) {
//       setTodoList(
//         todoList.map((t) =>
//           t.id === editingTaskId ? { ...t, title: newTask, note: taskNote } : t,
//         ),
//       );
//       setEditingTaskId(null);
//     } else {
//       setTodoList([
//         ...todoList,
//         { id: Date.now(), title: newTask, note: taskNote, done: false },
//       ]);
//     }
//     setNewTask("");
//     setTaskNote("");
//   };

//   const submitFinalReport = async () => {
//     if (clockHistory.length === 0 && !isClockedIn)
//       return Alert.alert("Alert", "Clock-in first.");
//     setIsSubmitting(true);
//     try {
//       const token = await AsyncStorage.getItem("userToken");
//       const userId = await AsyncStorage.getItem("userId");

//       const formData = new FormData();
//       formData.append("notes", notes.trim());
//       formData.append("clock_history", JSON.stringify(clockHistory));
//       formData.append("locationName", locationName);
//       formData.append("status", "completed");
//       formData.append("userId", userId || "1");
//       formData.append("todos", JSON.stringify(todoList));

//       // PDF File Upload Logic
//       if (auditFile) {
//         const fileUri =
//           Platform.OS === "android"
//             ? auditFile.uri
//             : auditFile.uri.replace("file://", "");
//         formData.append("audit_pdf", {
//           uri: fileUri,
//           name: auditFile.name || "report.pdf",
//           type: "application/pdf",
//         } as any);
//       }

//       const res = await fetch(
//         `${BASE_URL}/universal-audits/${auditId}/submit-report`,
//         {
//           method: "POST",
//           body: formData,
//           headers: { Authorization: `Bearer ${token}` },
//         },
//       );

//       const result = await res.json();
//       if (result.success) {
//         await AsyncStorage.multiRemove([
//           `@clockIn_${auditId}`,
//           `@clockHistory_${auditId}`,
//         ]);
//         Alert.alert("Success", "Submitted.");
//         navigation.goBack();
//       } else {
//         Alert.alert("Unsuccess", result.error || "Submission error");
//       }
//     } catch (err) {
//       Alert.alert("Error", "Upload failed.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   if (isInitialLoading)
//     return (
//       <ActivityIndicator style={tw`flex-1`} size="large" color="#1E40AF" />
//     );

//   return (
//     <SafeAreaView style={tw`flex-1 bg-gray-100`} edges={["top"]}>
//       <StatusBar
//         barStyle="light-content"
//         translucent
//         backgroundColor="transparent"
//       />

//       {/* Blue Header Section - Fixed to Top */}
//       <LinearGradient
//         colors={["#38BDF8", "#1E40AF"]}
//         style={tw`px-5 pt-2 pb-8 rounded-b-3xl shadow-lg mt--1`}
//       >
//         <View style={tw`flex-row justify-between items-center mt-2`}>
//           <View>
//             <Text style={tw`text-white text-xl font-bold`}>Audit Profile</Text>
//             <Text style={tw`text-blue-100 text-sm`}>{branchName}</Text>
//           </View>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Ionicons name="close-circle" size={32} color="white" />
//           </TouchableOpacity>
//         </View>
//       </LinearGradient>

//       <ScrollView contentContainerStyle={tw`p-5`}>
//         <InfoCard title="Institution" value={branchName} icon="business" />

//         <View style={tw`flex-row justify-between mb-4`}>
//           <DateCard title="Assigned" date={assignedDate} isSmall />
//           <DateCard title="Deadline" date={deadline} isSmall />
//         </View>

//         {/* Attendance Log Section */}
//         <View
//           style={tw`bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100`}
//         >
//           <Text style={tw`text-blue-800 font-bold mb-2 text-xs uppercase`}>
//             Attendance Log
//           </Text>
//           {clockHistory.map((item, index) => (
//             <View
//               key={index}
//               style={tw`flex-row justify-between py-2 border-b border-gray-50`}
//             >
//               <View>
//                 <Text style={tw`text-gray-400 text-[9px]`}>IN</Text>
//                 <Text style={tw`text-gray-700 font-bold text-xs`}>
//                   {item.in}
//                 </Text>
//               </View>
//               <View style={tw`items-end`}>
//                 <Text style={tw`text-gray-400 text-[9px]`}>OUT</Text>
//                 <Text style={tw`text-gray-700 font-bold text-xs`}>
//                   {item.out}
//                 </Text>
//               </View>
//             </View>
//           ))}
//           {isClockedIn && (
//             <View
//               style={tw`flex-row justify-between py-2 bg-blue-50 px-2 rounded-lg mt-1`}
//             >
//               <View>
//                 <Text style={tw`text-blue-400 text-[9px]`}>ACTIVE IN</Text>
//                 <Text style={tw`text-blue-800 font-bold text-xs`}>
//                   {clockInTime}
//                 </Text>
//               </View>
//               <View style={tw`items-end`}>
//                 <Text style={tw`text-blue-400 text-[9px]`}>STATUS</Text>
//                 <Text style={tw`text-blue-800 font-bold text-xs`}>WORKING</Text>
//               </View>
//             </View>
//           )}
//         </View>

//         <TouchableOpacity
//           onPress={handleClockAction}
//           style={tw`mb-4 rounded-2xl overflow-hidden shadow-md`}
//         >
//           <LinearGradient
//             colors={
//               isClockedIn ? ["#F87171", "#B91C1B"] : ["#34D399", "#065F46"]
//             }
//             style={tw`py-4 items-center`}
//           >
//             {isFetchingLocation ? (
//               <ActivityIndicator color="white" />
//             ) : (
//               <Text style={tw`text-white font-bold text-lg`}>
//                 {isClockedIn ? "CLOCK OUT" : "CLOCK IN"}
//               </Text>
//             )}
//           </LinearGradient>
//         </TouchableOpacity>

//         {/* Tasks Section with Edit and Hold-Delete */}
//         <View style={tw`bg-white p-4 rounded-2xl mb-4 shadow-sm`}>
//           <Text style={tw`font-bold mb-3 text-blue-800`}>
//             {editingTaskId ? "Edit Task" : "Add New Task"}
//           </Text>
//           <TextInput
//             value={newTask}
//             onChangeText={setNewTask}
//             placeholder="Task Name"
//             style={tw`border border-gray-100 rounded-xl px-4 h-12 mb-2 bg-gray-50`}
//           />
//           <TextInput
//             value={taskNote}
//             onChangeText={setTaskNote}
//             placeholder="Notes"
//             style={tw`border border-gray-100 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
//           />
//           <TouchableOpacity
//             onPress={handleAddOrUpdateTask}
//             style={tw`${editingTaskId ? "bg-orange-500" : "bg-blue-600"} py-3 rounded-xl items-center`}
//           >
//             <Text style={tw`text-white font-bold`}>
//               {editingTaskId ? "UPDATE TASK" : "ADD TASK"}
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {todoList.map((item) => (
//           <View
//             key={item.id}
//             style={tw`bg-white p-3 rounded-xl mb-2 shadow-sm border-l-4 ${item.done ? "border-green-400" : "border-blue-400"} flex-row items-center`}
//           >
//             <TouchableOpacity
//               onPress={() =>
//                 setTodoList(
//                   todoList.map((t) =>
//                     t.id === item.id ? { ...t, done: !t.done } : t,
//                   ),
//                 )
//               }
//             >
//               <Ionicons
//                 name={item.done ? "checkbox" : "square-outline"}
//                 size={22}
//                 color={item.done ? "#22C55E" : "#6B7280"}
//               />
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={tw`ml-2 flex-1`}
//               onPress={() => {
//                 setEditingTaskId(item.id);
//                 setNewTask(item.title);
//                 setTaskNote(item.note || "");
//               }}
//               onLongPress={() => {
//                 Alert.alert("Delete Task", "Delete this task?", [
//                   { text: "No" },
//                   {
//                     text: "Yes",
//                     onPress: () =>
//                       setTodoList(todoList.filter((t) => t.id !== item.id)),
//                   },
//                 ]);
//               }}
//             >
//               <Text
//                 style={[
//                   tw`text-gray-800 font-medium`,
//                   item.done && tw`line-through text-gray-400`,
//                 ]}
//               >
//                 {item.title}
//               </Text>
//               {item.note && (
//                 <Text style={tw`text-gray-400 text-xs`}>{item.note}</Text>
//               )}
//             </TouchableOpacity>
//           </View>
//         ))}

//         <NotesCard
//           value={notes}
//           onChangeText={setNotes}
//           selectedFile={auditFile}
//           onFileSelect={setAuditFile}
//           onFileRemove={() => setAuditFile(null)}
//         />

//         <TouchableOpacity
//           onPress={submitFinalReport}
//           disabled={isSubmitting}
//           style={tw`bg-blue-600 py-4 rounded-2xl items-center mt-4 mb-10 shadow-lg`}
//         >
//           {isSubmitting ? (
//             <ActivityIndicator color="white" />
//           ) : (
//             <Text style={tw`text-white font-bold text-lg`}>SUBMIT REPORT</Text>
//           )}
//         </TouchableOpacity>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default AuditDetailScreen;

import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";

import { DateCard } from "./widgets/DateCard";
import { InfoCard } from "./widgets/InfoCard";
import { NotesCard } from "./widgets/NotesCard";

const BASE_URL = "http://192.168.43.254:5000/api";

const AuditDetailScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { auditId, branchName } = route.params || {};

  const [assignedDate, setAssignedDate] = useState<string | null>(null);
  const [deadline, setDeadline] = useState<string | null>(null);
  const [locationName, setLocationName] = useState("");
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [clockHistory, setClockHistory] = useState<
    { in: string; out: string }[]
  >([]);

  const [notes, setNotes] = useState("");
  const [todoList, setTodoList] = useState<any[]>([]);
  const [auditFile, setAuditFile] = useState<any>(null);
  const [newTask, setNewTask] = useState("");
  const [taskNote, setTaskNote] = useState("");

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);

  useEffect(() => {
    const init = async () => {
      await fetchAuditDetails();
      await checkLocalClockStatus();
    };
    init();
  }, []);

  const checkLocalClockStatus = async () => {
    try {
      const savedIn = await AsyncStorage.getItem(`@clockIn_${auditId}`);
      const savedHistory = await AsyncStorage.getItem(
        `@clockHistory_${auditId}`,
      );
      if (savedIn) {
        setClockInTime(savedIn);
        setIsClockedIn(true);
      }
      if (savedHistory) setClockHistory(JSON.parse(savedHistory));
    } catch (e) {
      console.log("Storage error", e);
    }
  };

  const fetchAuditDetails = async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");
      const res = await axios.get(`${BASE_URL}/universal-audits/get-all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const audit = res.data.find((a: any) => a.id == auditId);
      if (audit) {
        setAssignedDate(audit.assigned_date?.split("T")[0]);
        setDeadline(audit.deadline?.split("T")[0]);
        if (audit.notes) setNotes(audit.notes);
        if (audit.todos) {
          const parsed =
            typeof audit.todos === "string"
              ? JSON.parse(audit.todos)
              : audit.todos;
          setTodoList(parsed || []);
        }
      }
    } catch (err) {
      console.log("Fetch error:", err);
    } finally {
      setIsInitialLoading(false);
    }
  };

  const handleClockAction = async () => {
    const now = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    if (!isClockedIn) {
      setIsFetchingLocation(true);
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") return Alert.alert("Permission denied");
        const loc = await Location.getCurrentPositionAsync({});
        setLocationName(
          `Lat: ${loc.coords.latitude.toFixed(4)}, Lng: ${loc.coords.longitude.toFixed(4)}`,
        );

        await AsyncStorage.setItem(`@clockIn_${auditId}`, now);
        setClockInTime(now);
        setIsClockedIn(true);
      } catch (err) {
        Alert.alert("Error", "Location failed.");
      } finally {
        setIsFetchingLocation(false);
      }
    } else {
      Alert.alert("Clock Out", "End session?", [
        { text: "No" },
        {
          text: "Yes",
          onPress: async () => {
            const newHistory = [
              ...clockHistory,
              { in: clockInTime!, out: now },
            ];
            await AsyncStorage.setItem(
              `@clockHistory_${auditId}`,
              JSON.stringify(newHistory),
            );
            await AsyncStorage.removeItem(`@clockIn_${auditId}`);
            setClockHistory(newHistory);
            setClockInTime(null);
            setIsClockedIn(false);
          },
        },
      ]);
    }
  };

  const handleAddOrUpdateTask = () => {
    if (!newTask.trim()) return;
    if (editingTaskId) {
      setTodoList(
        todoList.map((t) =>
          t.id === editingTaskId ? { ...t, title: newTask, note: taskNote } : t,
        ),
      );
      setEditingTaskId(null);
    } else {
      setTodoList([
        ...todoList,
        { id: Date.now(), title: newTask, note: taskNote, done: false },
      ]);
    }
    setNewTask("");
    setTaskNote("");
  };

  const submitFinalReport = async () => {
    if (clockHistory.length === 0 && !isClockedIn)
      return Alert.alert("Alert", "Clock-in first.");
    setIsSubmitting(true);
    try {
      const token = await AsyncStorage.getItem("userToken");
      const userId = await AsyncStorage.getItem("userId");

      const formData = new FormData();
      formData.append("notes", notes.trim());
      formData.append("clock_history", JSON.stringify(clockHistory));
      formData.append("locationName", locationName);
      formData.append("status", "completed");
      formData.append("userId", userId || "1");
      formData.append("todos", JSON.stringify(todoList));

      // PDF File Upload Logic
      if (auditFile) {
        const fileUri =
          Platform.OS === "android"
            ? auditFile.uri
            : auditFile.uri.replace("file://", "");
        formData.append("audit_pdf", {
          uri: fileUri,
          name: auditFile.name || "report.pdf",
          type: "application/pdf",
        } as any);
      }

      const res = await fetch(
        `${BASE_URL}/universal-audits/${auditId}/submit-report`,
        {
          method: "POST",
          body: formData,
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      const result = await res.json();
      if (result.success) {
        await AsyncStorage.multiRemove([
          `@clockIn_${auditId}`,
          `@clockHistory_${auditId}`,
        ]);
        Alert.alert("Success", "Submitted.");
        navigation.goBack();
      } else {
        Alert.alert("Unsuccess", result.error || "Submission error");
      }
    } catch (err) {
      Alert.alert("Error", "Upload failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isInitialLoading)
    return (
      <ActivityIndicator style={tw`flex-1`} size="large" color="#1E40AF" />
    );

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-100`} edges={["top"]}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {/* Blue Header Section - Fixed to Top */}
      <LinearGradient
        colors={["#38BDF8", "#1E40AF"]}
        style={tw`px-5 pt-2 pb-8 rounded-b-3xl shadow-lg mt--1`}
      >
        <View style={tw`flex-row justify-between items-center mt-2`}>
          <View>
            <Text style={tw`text-white text-xl font-bold`}>Audit Profile</Text>
            <Text style={tw`text-blue-100 text-sm`}>{branchName}</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="close-circle" size={32} color="white" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={tw`p-5`}>
        <InfoCard title="Institution" value={branchName} icon="business" />

        <View style={tw`flex-row justify-between mb-4`}>
          <DateCard title="Assigned" date={assignedDate} isSmall />
          <DateCard title="Deadline" date={deadline} isSmall />
        </View>

        {/* Attendance Log Section */}
        <View
          style={tw`bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100`}
        >
          <Text style={tw`text-blue-800 font-bold mb-2 text-xs uppercase`}>
            Attendance Log
          </Text>
          {clockHistory.map((item, index) => (
            <View
              key={index}
              style={tw`flex-row justify-between py-2 border-b border-gray-50`}
            >
              <View>
                <Text style={tw`text-gray-400 text-[9px]`}>IN</Text>
                <Text style={tw`text-gray-700 font-bold text-xs`}>
                  {item.in}
                </Text>
              </View>
              <View style={tw`items-end`}>
                <Text style={tw`text-gray-400 text-[9px]`}>OUT</Text>
                <Text style={tw`text-gray-700 font-bold text-xs`}>
                  {item.out}
                </Text>
              </View>
            </View>
          ))}
          {isClockedIn && (
            <View
              style={tw`flex-row justify-between py-2 bg-blue-50 px-2 rounded-lg mt-1`}
            >
              <View>
                <Text style={tw`text-blue-400 text-[9px]`}>ACTIVE IN</Text>
                <Text style={tw`text-blue-800 font-bold text-xs`}>
                  {clockInTime}
                </Text>
              </View>
              <View style={tw`items-end`}>
                <Text style={tw`text-blue-400 text-[9px]`}>STATUS</Text>
                <Text style={tw`text-blue-800 font-bold text-xs`}>WORKING</Text>
              </View>
            </View>
          )}
        </View>

        <TouchableOpacity
          onPress={handleClockAction}
          style={tw`mb-4 rounded-2xl overflow-hidden shadow-md`}
        >
          <LinearGradient
            colors={
              isClockedIn ? ["#F87171", "#B91C1B"] : ["#34D399", "#065F46"]
            }
            style={tw`py-4 items-center`}
          >
            {isFetchingLocation ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={tw`text-white font-bold text-lg`}>
                {isClockedIn ? "CLOCK OUT" : "CLOCK IN"}
              </Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* Tasks Section with Edit and Hold-Delete */}
        <View style={tw`bg-white p-4 rounded-2xl mb-4 shadow-sm`}>
          <Text style={tw`font-bold mb-3 text-blue-800`}>
            {editingTaskId ? "Edit Task" : "Add New Task"}
          </Text>
          <TextInput
            value={newTask}
            onChangeText={setNewTask}
            placeholder="Task Name"
            style={tw`border border-gray-100 rounded-xl px-4 h-12 mb-2 bg-gray-50`}
          />
          <TextInput
            value={taskNote}
            onChangeText={setTaskNote}
            placeholder="Notes"
            style={tw`border border-gray-100 rounded-xl px-4 h-12 mb-3 bg-gray-50`}
          />
          <TouchableOpacity
            onPress={handleAddOrUpdateTask}
            style={tw`${editingTaskId ? "bg-orange-500" : "bg-blue-600"} py-3 rounded-xl items-center`}
          >
            <Text style={tw`text-white font-bold`}>
              {editingTaskId ? "UPDATE TASK" : "ADD TASK"}
            </Text>
          </TouchableOpacity>
        </View>

        {todoList.map((item) => (
          <View
            key={item.id}
            style={tw`bg-white p-3 rounded-xl mb-2 shadow-sm border-l-4 ${item.done ? "border-green-400" : "border-blue-400"} flex-row items-center`}
          >
            <TouchableOpacity
              onPress={() =>
                setTodoList(
                  todoList.map((t) =>
                    t.id === item.id ? { ...t, done: !t.done } : t,
                  ),
                )
              }
            >
              <Ionicons
                name={item.done ? "checkbox" : "square-outline"}
                size={22}
                color={item.done ? "#22C55E" : "#6B7280"}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={tw`ml-2 flex-1`}
              onPress={() => {
                setEditingTaskId(item.id);
                setNewTask(item.title);
                setTaskNote(item.note || "");
              }}
              onLongPress={() => {
                Alert.alert("Delete Task", "Delete this task?", [
                  { text: "No" },
                  {
                    text: "Yes",
                    onPress: () =>
                      setTodoList(todoList.filter((t) => t.id !== item.id)),
                  },
                ]);
              }}
            >
              <Text
                style={[
                  tw`text-gray-800 font-medium`,
                  item.done && tw`line-through text-gray-400`,
                ]}
              >
                {item.title}
              </Text>
              {item.note && (
                <Text style={tw`text-gray-400 text-xs`}>{item.note}</Text>
              )}
            </TouchableOpacity>
          </View>
        ))}

        <NotesCard
          value={notes}
          onChangeText={setNotes}
          selectedFile={auditFile}
          onFileSelect={setAuditFile}
          onFileRemove={() => setAuditFile(null)}
        />

        <TouchableOpacity
          onPress={submitFinalReport}
          disabled={isSubmitting}
          style={tw`bg-blue-600 py-4 rounded-2xl items-center mt-4 mb-10 shadow-lg`}
        >
          {isSubmitting ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={tw`text-white font-bold text-lg`}>SUBMIT REPORT</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AuditDetailScreen;
