/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import MainScreen from './screens/MainScreen';
import SignIn from './screens/SignIn';
import ShopkeeperProfile from './screens/ShopkeeperProfile';
import EditAccount from './screens/EditAccountShKp';
import ShopCard from './common/ShopCard';
import SplashScreen from './screens/SplashScreen';
import OnboradingA from './screens/onboarding/OnboardingA';
import OnboradingB from './screens/onboarding/OnboardingB';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);     
