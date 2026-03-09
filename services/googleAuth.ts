import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "../firebase/config";
import { useEffect } from "react";
import { router } from "expo-router";

WebBrowser.maybeCompleteAuthSession();

export const useGoogleLogin = () => {

  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: "961762010646-tg9d34b8ca890kn3baf35bqoqqb6d2jm.apps.googleusercontent.com",

    scopes: ["openid", "profile", "email"],

    responseType: "id_token"
  });

  useEffect(() => {

    const login = async () => {

      if (response?.type === "success") {

        const idToken = response.params?.id_token;

        console.log("GOOGLE TOKEN:", idToken);

        if (!idToken) {
          console.log("TOKEN GOOGLE TIDAK ADA");
          return;
        }

        const credential = GoogleAuthProvider.credential(idToken);

        await signInWithCredential(auth, credential);

        router.replace("/");
      }

    };

    login();

  }, [response]);

  const handleGoogleLogin = async () => {
    await promptAsync();
  };

  return { handleGoogleLogin };

};