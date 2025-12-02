import Geolocation, { GeoCoordinates } from 'react-native-geolocation-service';
import { PermissionsAndroid, Platform } from 'react-native';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';

const ANDROID_PERMISSION = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
const IOS_PERMISSION = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;

export const requestLocationPermission = async () => {
  if (Platform.OS === 'ios') {
    const status = await check(IOS_PERMISSION);
    if (status === RESULTS.GRANTED) {
      return true;
    }
    const result = await request(IOS_PERMISSION);
    return result === RESULTS.GRANTED;
  }

  const hasPermission = await PermissionsAndroid.check(ANDROID_PERMISSION);
  if (hasPermission) {
    return true;
  }
  const granted = await PermissionsAndroid.request(ANDROID_PERMISSION);
  return granted === PermissionsAndroid.RESULTS.GRANTED;
};

export const getCurrentCoordinates = () =>
  new Promise<GeoCoordinates>((resolve, reject) => {
    Geolocation.getCurrentPosition(
      (position) => resolve(position.coords),
      (error) => reject(error),
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      },
    );
  });

