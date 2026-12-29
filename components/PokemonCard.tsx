import {
  View,
  Text,
  StyleSheet,
  Platform,
  Image,
  ImageSourcePropType,
} from "react-native";

interface PokemonCardProps {
  id: number;
  name: string;
  image: ImageSourcePropType;
  type: string;
  hp: number;
  moves: string[];
  weaknesses: string[];
}

interface TypeDetailsProps {
  borderColor: string;
  emoji: string;
}

const getTypeDetails = (type: string): TypeDetailsProps => {
  switch (type.toLowerCase()) {
    case "electric":
      return { borderColor: "#FFD700", emoji: "⚡" };
    case "water":
      return { borderColor: "#6493EA", emoji: "💧" };
    case "fire":
      return { borderColor: "#FF5733", emoji: "🔥" };
    case "grass":
      return { borderColor: "#66CC66", emoji: "🌿" };
    default:
      return { borderColor: "#A0A0A0", emoji: "❓" };
  }
};

const PokemonCard = ({
  name,
  image,
  type,
  hp,
  moves,
  weaknesses,
}: PokemonCardProps) => {
  const { borderColor, emoji } = getTypeDetails(type);

  return (
    <View style={styles.card}>
      <View style={styles.nameContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.hp}>❤ {hp}</Text>
      </View>

      <Image
        source={image}
        accessibilityLabel={`${name} pokemon`}
        style={styles.image}
      />

      <View style={styles.typeContainer}>
        <View style={[styles.badge, { borderColor }]}>
          <Text style={styles.typeEmoji}>{emoji}</Text>
          <Text style={styles.typeText}>{type}</Text>
        </View>
      </View>

      <View style={styles.movesContainer}>
        <Text style={styles.movesText}>
          <Text style={{ color: borderColor }}>Moves: </Text>
          {moves.join(", ")}
        </Text>
      </View>

      <View style={styles.weaknessesContainer}>
        <Text style={styles.weaknessesText}>
          <Text style={{ color: borderColor }}>Weaknesses:</Text>{" "}
          {weaknesses.join(", ")}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#333",
    padding: 16,
    margin: 16,
    // for box shadow
    ...Platform.select({
      ios: {
        shadowOffset: {
          width: 2,
          height: 2,
        },
        shadowColor: "#333",
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    }),
  },

  nameContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },

  name: {
    fontSize: 30,
    fontWeight: "bold",
  },

  hp: {
    fontSize: 22,
  },

  image: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    marginBottom: 16,
  },

  typeContainer: {
    marginBottom: 40,
    alignItems: "center",
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 3,
  },

  typeEmoji: {
    fontSize: 30,
    marginRight: 12,
  },

  typeText: {
    fontSize: 22,
    fontWeight: "bold",
  },

  movesContainer: {
    marginBottom: 16,
  },

  movesText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  weaknessesContainer: {
    marginBottom: 8,
  },

  weaknessesText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default PokemonCard;
