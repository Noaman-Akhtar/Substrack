import "@/global.css";
import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SubscriptionsDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text className="text-xl font-bold  text-blue-500">
        Subscription Details: {id}{" "}
      </Text>
      <Link href=".."> Go Back</Link>
    </View>
  );
};
export default SubscriptionsDetails;
