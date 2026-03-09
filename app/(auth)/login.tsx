import { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet, Alert } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/config";
import { router } from "expo-router";
import { useGoogleLogin } from "../../services/googleAuth";

export default function Login() {

  const { handleGoogleLogin } = useGoogleLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {

    if (!email || !password) {
      Alert.alert("Error", "Email dan password harus diisi");
      return;
    }

    try {

      setLoading(true);

      await signInWithEmailAndPassword(auth, email, password);

      router.replace("/");

    } catch (err: any) {

      Alert.alert("Login gagal", err.message);

    } finally {

      setLoading(false);

    }

  };

  const loginGoogle = async () => {

    try {

      await handleGoogleLogin();

    } catch (err: any) {

      Alert.alert("Google Login Error", err.message);

    }

  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Login</Text>

      <Text>Email</Text>

      <TextInput
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        placeholder="email"
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text>Password</Text>

      <TextInput
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        placeholder="password"
      />

      <View style={styles.button}>
        <Button title={loading ? "Loading..." : "Login"} onPress={handleLogin} />
      </View>

      <View style={styles.button}>
        <Button title="Login dengan Google" onPress={loginGoogle} />
      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8
  },

  button: {
    marginTop: 10
  }

});