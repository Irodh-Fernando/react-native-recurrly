import { Text, View } from 'react-native'
import React from 'react'
import {Link} from "expo-router";

const Settings = () => {
  return (
    <View>
      <Text>Settings</Text>
      <Link href="/" className="mt-1.5">Go Back</Link>
    </View>
  )
}

export default Settings