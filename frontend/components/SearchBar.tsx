// components/SearchBar.tsx
import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  onSearch: (value: string) => void;
  placeholder?: string;
};

const SearchBar: React.FC<Props> = ({ onSearch, placeholder = "City name" }) => {
  const [text, setText] = useState<string>("");

  const submit = () => {
    const trimmed = text.trim();
    if (trimmed.length) onSearch(trimmed);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={text}
        onChangeText={setText}
        onSubmitEditing={submit}
        returnKeyType="search"
      />
      <TouchableOpacity style={styles.btn} onPress={submit}>
        <Text style={styles.btnText}>Search</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: { flexDirection: "row", width: "100%", marginTop: 18 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
    backgroundColor: "#fff",
  },
  btn: {
    backgroundColor: "#2e8bff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontWeight: "700" },
});
