import "@/global.css"
import { Text, View } from "react-native";
import {Link} from "expo-router";

import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
import { styled } from "nativewind";
const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
    return (
        <SafeAreaView className="flex-1 items-center justify-center bg-background p-5">
            <Text className="text-xl font-bold text-blue-400">
                Welcome to Nativewind!
            </Text>
            <Text className="text-sm font-serif text-blue-500">
                Irodh Fernando
            </Text>
            <Link href="/onboarding" className="mt-4 rounded bg-primary text-white p-4">Go to Onboarding</Link>
            <Link href="/(auth)/sign-in" className="absolute mt-45 mr-20 rounded bg-success text-white p-2">Sign in</Link>
            <Link href="/(auth)/sign-up" className="absolute mt-45 ml-20 rounded bg-destructive text-white p-2">Sign up</Link>

            <Link href="/app/subscriptions/spotify" className="absolute mt-80">Spotify Subscription</Link>
            <Link href={{pathname: "/subscriptions/[id]", params: {id:"claude"}}} className="absolute mt-90" >Claude Max Subscription</Link>
            <Link href="/(tabs)/settings" className="absolue mt-70">Settings</Link>
        </SafeAreaView>
    );
}





/*import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
        <Text>Hi, I'm Irodh 😜😜</Text>
        <Text>Love u loads 😘❤</Text>
        <Text>HI AMMI</Text>
        <Text>What r u doig with my phone????😒</Text>
    </View>
  );
}
*/