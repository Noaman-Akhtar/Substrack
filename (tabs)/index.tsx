import "@/global.css";
import { Text, View } from "react-native";
import { Link } from "expo-router";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold  text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Link href="/Onboarding" className="mt-4 rounded bg-primary text-white p-4">
      Go to Onboarding
      </Link>
      <Link href="../(auth)/Signup" className="mt-4 rounded bg-primary text-white p-4">
      Go to SignUp
      </Link>
      <Link href="../(auth)/Signin" className="mt-4 rounded bg-primary text-white p-4">
      Go to SignIn
      </Link>
     <Link href="../subscriptions/spotify" className="mt-4 rounded bg-primary text-white p-4">
     Spotify Subscription </Link>
     <Link href ={{
        pathname: "../subscriptions/[id]",
        params: { id: "claude" },
     }}
      >
        Claude Max Subscription
      </Link>
    </View>
  );
}