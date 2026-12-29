import { StyleSheet, Platform, ScrollView } from "react-native";
import PokemonCard from "../../components/PokemonCard";
import { SafeAreaView } from "react-native-safe-area-context";
import pokemonImages from "../../data/pokemonImages";
import pokemonData from "../../data/pokemon.json";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {pokemonData.map((pokemon) => (
          <PokemonCard
            {...pokemon}
            image={pokemonImages[pokemon.id]}
            key={pokemon.id}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: Platform.OS === "android" ? 25 : 0,
  },
});
