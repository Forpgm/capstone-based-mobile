import searchApi from "@/apis/search.api";
import { PublicSearchProps } from "@/features/auth/types/publicSearch.types";
import { isAxiosBadRequestError } from "@/utils/error";
import { Feather } from "@expo/vector-icons";
import { useMutation } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";

export default function SearchResult() {
  const router = useRouter();
  const { query } = useLocalSearchParams<{ query: string }>();
  const [searchResult, setSearchResult] = useState<PublicSearchProps[]>([]);
  const [searchText, setSearchText] = useState(query);
  const [showFilters, setShowFilters] = useState(true);

  const publicSearchMutation = useMutation({
    mutationFn: () => searchApi.publicSearch(searchText),
  });

  const handleSearch = () => {
    publicSearchMutation.mutate(query, {
      onSuccess: (data) => {
        setSearchResult(data.data.results);
      },
      onError: (error) => {
        if (isAxiosBadRequestError(error)) {
          ToastAndroid.show(
            "Yêu cầu tìm kiếm không hợp lệ. Vui lòng thử lại.",
            ToastAndroid.LONG
          );
        }
      },
    });
  };

  useEffect(() => {
    if (query) {
      handleSearch();
    }
  }, [query]);

  return (
    <SafeAreaView className="flex-1 bg-background p-4 mt-10">
      <View className="flex-row items-center mb-3">
        <TextInput
          className="flex-1 border border-gray-300 rounded-xl p-3 text-foreground bg-card"
          placeholder="Tìm kiếm"
          placeholderTextColor="gray"
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={() => {
            handleSearch();
          }}
          returnKeyType="search"
        />
        <TouchableOpacity
          className="ml-2 p-2 rounded-full bg-primary"
          onPress={() => setShowFilters(!showFilters)}
        >
          <Feather name="filter" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Search results */}
      <FlatList
        data={searchResult}
        keyExtractor={(item) => item.mall_id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        className="mt-4"
        renderItem={({ item }) => (
          <TouchableOpacity
            className="flex-1 m-1 p-3 rounded-xl border border-gray-200 bg-card"
            onPress={() => {}}
          >
            <Image
              source={{ uri: "https://via.placeholder.com/150" }}
              className="w-full h-24 rounded-xl mb-2 bg-gray-200"
              blurRadius={3}
              resizeMode="cover"
            />
            <Text className="font-bold text-foreground">{item.mall_name}</Text>
            <Text className="text-muted-foreground mt-1">
              {item.mall_type} • {item.number_of_floors} tầng
            </Text>
            <Text className=" mt-0.5">{item.total_floor_area_m2} m²</Text>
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
