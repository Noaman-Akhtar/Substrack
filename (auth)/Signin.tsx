import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

const Signin = () => {
  return (
    <View>
      <Text>SignIn</Text>
      <Link
        href="../(auth)/Signup"
        className="mt-4 rounded bg-blue-500 p-4 text-white"
      >
        Go to SignUp
      </Link>
    </View>
  );
};
export default Signin;
