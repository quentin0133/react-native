import { useEffect, useState, useRef } from "react";
import {
  Button,
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
  ScrollView,
  Image,
  Pressable,
  Alert,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { File, Directory, Paths } from "expo-file-system";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BatteryState, usePowerState } from "expo-battery";
import { Ionicons, MaterialIcons, Entypo } from "@expo/vector-icons";

export default function App() {
  const cameraRef = useRef(null);
  const { lowPowerMode, batteryLevel, batteryState } = usePowerState();
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();

  const [cameraFacing, setCameraFacing] = useState("front");
  const [flashMode, setFlashMode] = useState("auto");
  const [pictures, setPictures] = useState([]);

  const economy = lowPowerMode || batteryLevel <= 0.2;

  const toggleCameraFacing = () => {
    setCameraFacing((current) => (current === "front" ? "back" : "front"));
  };

  const takePicture = async () => {
    const lowQuality = economy;
    const photo = await cameraRef.current?.takePictureAsync({
      quality: lowQuality ? 0.5 : 1,
    });
    if (!photo?.uri) return;

    const dir = new Directory(Paths.document, "photos");
    dir.create({ intermediates: true, idempotent: true });

    const source = new File(photo.uri);
    const destination = new File(dir, `${Date.now()}.jpg`);
    source.copy(destination);

    setPictures((p) => [...p, destination]);
  };

  const loadFacing = async () => {
    const facing = await AsyncStorage.getItem("facing");
    setCameraFacing(JSON.parse(facing));
  };

  const loadPictures = () => {
    const dir = new Directory(Paths.document, "photos");
    dir.create({ intermediates: true, idempotent: true });

    const pictures = dir.list().filter((entry) => entry instanceof File);

    setPictures(pictures);
  };

  const deletePicture = (picture) => {
    setPictures(pictures.filter((p) => p !== picture));
    picture.delete();
  };

  const askDeletePicture = (picture) => {
    Alert.alert(
      `Supprimer la photo ${picture.name}`,
      "Êtes-vous sûre de vouloir supprimer cette image ?",
      [
        {
          text: "Oui",
          onPress: () => deletePicture(picture),
          style: "destructive",
        },
        {
          text: "Non",
          style: "cancel",
        },
      ],
    );
  };

  const chargeState = () => {
    switch (batteryState) {
      case BatteryState.CHARGING:
        return "En charge";
      case BatteryState.UNPLUGGED:
        return "Sur batterie";
      default:
        return "Inconnu";
    }
  };

  useEffect(() => {
    requestCameraPermission();
    loadPictures();
    loadFacing();
  }, []);

  useEffect(() => {
    const json = JSON.stringify(cameraFacing);
    AsyncStorage.setItem("facing", json);
  }, [cameraFacing]);

  useEffect(() => {
    if (economy) setFlashMode("off");
  }, [lowPowerMode, batteryLevel]);

  if (!cameraPermission) {
    return null;
  }

  if (!cameraPermission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          L'application a besoin de l'autorisation de la caméra pour être
          utiliser
        </Text>
        <Button title="Autoriser la caméra" onPress={requestCameraPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        flash={flashMode}
        style={styles.camera}
        facing={cameraFacing}
      />
      <Text style={styles.batteryLevel}>
        {parseFloat(batteryLevel * 100).toFixed(0)}% {chargeState()}
      </Text>
      <ScrollView
        horizontal={true}
        style={styles.gallery}
        contentContainerStyle={styles.galleryContent}
      >
        {pictures.map((p, i) => (
          <Pressable key={i} onLongPress={() => askDeletePicture(p)}>
            <Image source={{ uri: p.uri }} style={styles.picture} />
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <MaterialIcons name="loop" size={48} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={takePicture}>
          <Ionicons name="camera" size={48} color="white" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setFlashMode(flashMode == "off" ? "on" : "off")}
          disabled={economy}
        >
          <Entypo
            name="flashlight"
            size={48}
            color={economy ? "#727272" : "white"}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    flexDirection: "row",
    backgroundColor: "transparent",
    width: "100%",
    paddingHorizontal: 64,
    gap: 50,
  },
  button: {
    flex: 1,
    alignItems: "center",
  },
  buttonDisabled: {
    flex: 1,
    alignItems: "center",
    color: "#727272",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  gallery: {
    top: 64,
    width: "100%",
    position: "absolute",
    backgroundColor: "transparent",
  },
  galleryContent: {
    flexDirection: "row",
    gap: 20,
    paddingHorizontal: 16,
  },
  picture: {
    width: 50,
    objectFit: "cover",
    aspectRatio: 9 / 16,
    borderColor: "#000",
    borderRadius: 2,
  },
  batteryLevel: {
    top: 164,
    paddingHorizontal: 8,
    position: "absolute",
    backgroundColor: "transparent",
    color: "#fff",
  },
});
