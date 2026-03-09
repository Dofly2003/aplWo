import { Stack, useRouter, useSegments } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";

export default function RootLayout() {

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {

      setUser(currentUser);
      setLoading(false);

    });

    return unsubscribe;

  }, []);

  useEffect(() => {

    if (loading) return;

    const inAuthGroup = segments[0] === "login";

    if (!user && !inAuthGroup) {
      router.replace("/login");
    }

    if (user && inAuthGroup) {
      router.replace("/");
    }

  }, [user, segments, loading]);

  if (loading) {
    return (
      <View
        style={{
          flex:1,
          justifyContent:"center",
          alignItems:"center"
        }}
      >
        <ActivityIndicator size="large"/>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown:false }}>
      <Stack.Screen name="login"/>
      <Stack.Screen name="(tabs)"/>
      <Stack.Screen name="wo/[id]"/>
      <Stack.Screen name="laporan/[projectId]"/>
    </Stack>
  );
}