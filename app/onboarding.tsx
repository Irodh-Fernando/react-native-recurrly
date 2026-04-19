import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {Link} from "expo-router";

const Onboarding = () => {
  return (
    <View style={styles.container}>
      <Text>onboarding</Text>
      <Link href="/">Go Back</Link>
    </View>
  )
}

export default Onboarding

const styles = StyleSheet.create({
  container: {}
})