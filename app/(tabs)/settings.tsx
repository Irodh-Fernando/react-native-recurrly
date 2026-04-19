import { Text, View } from 'react-native'
import React from 'react'
import {Link} from "expo-router";

import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
import { styled } from "nativewind";
const SafeAreaView = styled(RNSafeAreaView);

const Settings = () => {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text>Settings</Text>
      <Link href="/" className="mt-1.5">Go Back</Link>
    </SafeAreaView>
  )
}

export default Settings