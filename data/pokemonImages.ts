import { ImageSourcePropType } from "react-native";

const pokemonImages: Record<number, ImageSourcePropType> = {
  1: require("../assets/images/charmander.png"),
  2: require("../assets/images/squirtle.png"),
  3: require("../assets/images/bulbasaur.png"),
  4: require("../assets/images/pikachu.png"),
};

export default pokemonImages;
