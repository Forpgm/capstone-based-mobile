import { Feather } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const MOCK_BOOTHS = [
  {
    id: "1",
    name: "Booth Vinamilk",
    category: "Sữa",
    location: "Tầng 1",
    image:
      "https://i.pinimg.com/736x/7c/b4/d1/7cb4d17568d20aec97845bba5f43637a.jpg",
  },
  {
    id: "2",
    name: "Booth Merries",
    category: "Bỉm",
    location: "Tầng 2",
    image:
      "https://i.pinimg.com/736x/7c/b4/d1/7cb4d17568d20aec97845bba5f43637a.jpg",
  },
  {
    id: "3",
    name: "Booth Ensure",
    category: "Sữa",
    location: "Tầng 1",
    image:
      "https://i.pinimg.com/736x/7c/b4/d1/7cb4d17568d20aec97845bba5f43637a.jpg",
  },
  {
    id: "4",
    name: "Booth Huggies",
    category: "Bỉm",
    location: "Tầng 3",
    image:
      "https://i.pinimg.com/736x/7c/b4/d1/7cb4d17568d20aec97845bba5f43637a.jpg",
  },
];

export default function SearchResult() {
  const route = useRoute<any>();
  const query = route.params?.query || "";

  const [searchText, setSearchText] = useState(query);
  const [showFilters, setShowFilters] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-background p-4 mt-10">
      {/* Search input & filter icon */}
      <View className="flex-row items-center mb-3">
        <TextInput
          className="flex-1 border border-gray-300 rounded-xl p-3 text-foreground bg-card"
          placeholder="Tìm booth..."
          placeholderTextColor="gray"
          value={searchText}
          onChangeText={setSearchText}
          returnKeyType="search"
        />
        <TouchableOpacity
          className="ml-2 p-2 rounded-full bg-primary"
          onPress={() => setShowFilters(!showFilters)}
        >
          <Feather name="filter" size={24} color="white" />
        </TouchableOpacity>
      </View>
      {/* Filters */}
      {/* Search results */}
      <FlatList
        data={MOCK_BOOTHS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        className="mt-4"
        renderItem={({ item }) => (
          <TouchableOpacity
            className="flex-1 m-1 p-3 rounded-xl border border-gray-200 bg-card"
            onPress={() => {}}
          >
            <Image
              source={{ uri: item.image }}
              className="w-full h-24 rounded-xl mb-2 bg-gray-200"
              blurRadius={3}
              resizeMode="cover"
            />
            <Text className="font-bold text-foreground">{item.name}</Text>
            <Text className="text-muted-foreground mt-1">{item.category}</Text>
            <Text className="text-secondary-foreground mt-0.5 italic">
              {item.location}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text className="text-center mt-5 text-muted-foreground">
            Không có kết quả phù hợp
          </Text>
        }
      />
    </SafeAreaView>
  );
}
