import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

const SEARCH_KEYS = [
  "Tầng 1",
  "Tầng 2",
  "Tầng 3",
  "quận 1",
  "quận 3",
  "quận 5",
  "Diện tích 10m²",
  "Diện tích 20m²",
  "Diện tích 30m²",
  "Giá < 5 triệu",
  "Giá 5-10 triệu",
  "Giá > 10 triệu",
  "Gần thang máy",
  "Gần food court",
];

export default function SearchScreen() {
  const router = useRouter();
  const [searchText, setSearchText] = useState<string>("");

  const handleSelectKey = (key: string) => {
    setSearchText(key);
    router.push({
      pathname: "/search-result",
      params: {
        query: key,
      },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-background p-4 mt-10">
      {/* Search Input */}
      <TextInput
        className="border border-gray-300 rounded-xl p-3 text-foreground bg-card mb-3"
        placeholder="Tìm booth theo yêu cầu..."
        placeholderTextColor="gray"
        value={searchText}
        onChangeText={setSearchText}
        returnKeyType="search"
        onSubmitEditing={() => {
          router.navigate({
            pathname: "/search-result",
          });
        }}
      />

      {/* Suggestions*/}
      <FlatList
        data={SEARCH_KEYS}
        keyExtractor={(item) => item}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: 8,
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="flex-1 p-3 rounded-xl bg-card border border-gray-200 mr-2 mb-2"
            onPress={() => handleSelectKey(item)}
          >
            <Text className="text-foreground text-center">{item}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
