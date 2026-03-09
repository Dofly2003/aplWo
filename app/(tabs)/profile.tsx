import { View, Text, StyleSheet, Button, Image } from "react-native";
import { auth } from "../../firebase/config";
import { signOut } from "firebase/auth";
import { router } from "expo-router";

export default function Profile() {

  const user = auth.currentUser;

  const handleLogout = async () => {

    try {

      await signOut(auth);

      router.replace("/login");

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <View style={styles.container}>

      {/* Avatar */}

      <Image
        source={{
          uri: user?.photoURL || "https://i.pravatar.cc/150"
        }}
        style={styles.avatar}
      />

      {/* Name */}

      <Text style={styles.name}>
        {user?.displayName || "User"}
      </Text>

      {/* Email */}

      <Text style={styles.email}>
        {user?.email}
      </Text>

      {/* Logout */}

      <View style={styles.logout}>

        <Button
          title="Logout"
          onPress={handleLogout}
          color="#ef4444"
        />

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20
  },

  name: {
    fontSize: 22,
    fontWeight: "bold"
  },

  email: {
    fontSize: 16,
    color: "#666",
    marginTop: 5
  },

  logout: {
    marginTop: 30,
    width: "60%"
  }

});