import {
  Platform,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

const cardShadow = Platform.select({
  ios: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  android: {
    elevation: 4,
  },
  default: {},
});


function computePromoCardWidth(screenWidth) {
  if (!Number.isFinite(screenWidth) || screenWidth <= 0) {
    throw new RangeError(`Lebar layar tidak valid: ${screenWidth}`);
  }
  // 
  return Math.max(220, Math.min(Math.round(screenWidth - 64), 340));
}


export function Sesi2Demo2Component({ title, desc }) {
  const { width } = useWindowDimensions();
  const cardWidth = computePromoCardWidth(width);
//   console.log(cardWidth)

  return (

    <View style={{ alignItems: "center" }}>
        <View style={[
                styles.card, 
                {
                    shadowColor: "#0F172A",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.12,
                    shadowRadius: 8,
                }, 
                // { width: cardWidth }
            ]}>
            <Text style={styles.tag}>PROMO WONDR</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.desc}>{desc}</Text>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#1d3d70", borderRadius: 16, padding: 16 },
  tag: { color: "#f06634", fontWeight: "800", fontSize: 12 },
  title: { color: "#FFFFFF", fontWeight: "700", fontSize: 15, marginTop: 4 },
  desc: { color: "#CBD5E1", fontSize: 12, marginTop: 4 },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 12,
  },
});
