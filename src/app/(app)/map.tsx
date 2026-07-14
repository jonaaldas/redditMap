import { Camera, Map, Marker } from "@maplibre/maplibre-react-native";
import { SymbolView } from "expo-symbols";
import { Text, View } from "react-native";

const OPEN_FREE_MAP_STYLE = "https://tiles.openfreemap.org/styles/liberty";
const INITIAL_CENTER: [number, number] = [-73.9855, 40.758];

export default function MapScreen() {
  return (
    <View className="flex-1 bg-slate-950">
      <Map
        style={{ flex: 1 }}
        mapStyle={OPEN_FREE_MAP_STYLE}
        attribution
        logo={false}
        compass
        compassPosition={{ top: 96, right: 16 }}
        scaleBar
        scaleBarPosition={{ bottom: 120, left: 16 }}>
        <Camera center={INITIAL_CENTER} zoom={12} />
        <Marker lngLat={INITIAL_CENTER} anchor="bottom">
          <View className="items-center">
            <View className="h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-reddit">
              <SymbolView name="mappin" tintColor="white" size={22} />
            </View>
            <View className="-mt-1 h-3 w-3 rotate-45 bg-reddit" />
          </View>
        </Marker>
      </Map>

      <View className="absolute bottom-8 left-5 right-5 gap-2 rounded-[28px] bg-white/95 p-4">
        <Text className="text-lg font-black text-slate-950">OpenFreeMap + MapLibre</Text>
        <Text className="leading-5 text-slate-600">
          Free OpenStreetMap vector tiles rendered natively. This needs a development build because
          MapLibre includes native iOS code.
        </Text>
      </View>
    </View>
  );
}
