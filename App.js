
// import 'react-native-reanimated'
// import 'react-native-gesture-handler'
import React, { useEffect, useState } from 'react';

import {
  StyleSheet,
  View,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainScreen from './screens/MainScreen';
import ScrollScreen from './screens/ScrollScreen';
import SearchScreen from './screens/SearchScreen';
import SignIn from './screens/SignIn';
import ShopkeeperProfile from './screens/ShopkeeperProfile';
import EditAccountShKp from './screens/EditAccountShKp';
import CustomerProfile from './screens/CustomerProfile';
import EditAccountCu from './screens/EditProfileCu';
import SignUp from './screens/SignUp';
import { Provider } from 'react-redux';
import store from './redux/Store';
import { reload } from './redux/actions';
import MyProducts from './screens/MyProducts';
import SplashScreen from './screens/SplashScreen';
import OnboradingA from './screens/onboarding/OnboardingA';
import OnboradingB from './screens/onboarding/OnboardingB';
import OnboardingA from './screens/onboarding/OnboardingA';
import OnboardingB from './screens/onboarding/OnboardingB';


const Stack = createNativeStackNavigator();

function App() {
  const [splashScreen, setSplashScreen] = useState(true);
  let myTimeout;


  useEffect(() => {
    setTimeout(() => { setSplashScreen(false) }, 3000)
  }, [])


  if (splashScreen) {
    return (
      <SplashScreen />
    )
  }


  // useEffect(() => {
  //   reload();
  // }, [])

  return (
    <Provider store={store}>
      <NavigationContainer >
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="OnboardingA" component={OnboardingA} options={{}} />
          <Stack.Screen name="SignIn" component={SignIn} options={{}} />
          <Stack.Screen name="SignUp" component={SignUp} options={{}} />
          <Stack.Screen name="MainScreen" component={MainScreen} options={{}} />
          <Stack.Screen name="ScrollScreen" component={ScrollScreen} options={{}} />
          <Stack.Screen name="SearchScreen" component={SearchScreen} options={{}} />
          <Stack.Screen name="ShopkeeperProfile" component={ShopkeeperProfile} options={{}} />
          <Stack.Screen name="EditAccountShKp" component={EditAccountShKp} options={{}} />
          <Stack.Screen name="CustomerProfile" component={CustomerProfile} options={{}} />
          <Stack.Screen name="EditAccountCu" component={EditAccountCu} options={{}} />
          <Stack.Screen name="MyProducts" component={MyProducts} options={{ headerShown: true }} />
          <Stack.Screen name="OnboardingB" component={OnboardingB} options={{}} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
