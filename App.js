import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import BarangScreen from './screens/BarangScreen';
import BarangMasukScreen from './screens/BarangMasukScreen';
import BarangKeluarScreen from './screens/BarangKeluarScreen';
import LaporanScreen from './screens/LaporanScreen';
import TambahBarangScreen from './screens/TambahBarangScreen';
import TambahBarangKeluarScreen from './screens/TambahBarangKeluarScreen';
import TambahBarangMasukScreen from './screens/TambahBarangMasukScreen';
import EditBarangScreen from './screens/EditBarangScreen';
import DetailBarangKeluarScreen from './screens/DetailBarangKeluarScreen';
import DetailBarangMasukScreen from './screens/DetailBarangMasukScreen';
import StokDrumScreen from './screens/LaporanScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
   <NavigationContainer>
  <Stack.Navigator initialRouteName="Login">{/*supaya aplikasi langsung ke halaman login saat dibuka */}
    <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Barang" component={BarangScreen} options={{ headerShown: false }} />


        <Stack.Screen name="BarangMasuk" component={BarangMasukScreen} />
        <Stack.Screen name="BarangKeluar" component={BarangKeluarScreen} />
        <Stack.Screen name="Laporan" component={LaporanScreen}  options={{ title: 'Laporan Stok Drum' }}/>
        <Stack.Screen name="TambahBarang" component={TambahBarangScreen} />
        <Stack.Screen name="TambahBarangMasuk" component={TambahBarangMasukScreen} />
        <Stack.Screen name="TambahBarangKeluar" component={TambahBarangKeluarScreen} />
        <Stack.Screen name="EditBarang" component={EditBarangScreen} />
        <Stack.Screen name="DetailBarangKeluar" component={DetailBarangKeluarScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="DetailBarangMasuk" component={DetailBarangMasukScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="StokDrum" component={StokDrumScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
