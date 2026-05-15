import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

const Signup = () => {
  return (
    <View>
      <Text>SignUn</Text>
      <Link
        href="../(auth)/Signin"
        className="mt-4 rounded bg-blue-500 p-4 text-white"
      >
        Go to SignIn
      </Link>
    </View>
  );
};
export default Signup;
