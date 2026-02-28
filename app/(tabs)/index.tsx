import { useState } from "react";
import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Index() {
 
  const [count, setCount] = useState(0);
  const [signal, setSignal] = useState(false);
  const [array, setArray] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState("");

  type Item = {
    name: string;
    createdAt: string;
  };

  const [inputList, setInputList] = useState<Item[]>([]);

  function getFormattedDate() {
    const now = new Date();

    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

   
    return `${day}/${month}/${year}, ${hours}:${minutes}:${seconds}`; 
  }

  function appendInput() {
    if (!inputValue.trim()) return;

    const newItem: Item = {
      name: inputValue,
      createdAt: getFormattedDate(),
    };

    setInputList([...inputList, newItem]);
    setInputValue("");
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "skyblue",
        paddingTop: 50,
      }}
    >
      <TextInput
        value={inputValue}
        onChangeText={setInputValue}
        placeholder="Digite a tarefa..."
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
          borderRadius: 5,
          width: "80%", 
          backgroundColor: "white",
        }}
      />
      
      <TouchableOpacity
        onPress={appendInput}
        style={{ padding: 15, backgroundColor: "black", borderRadius: 10, marginBottom: 20, width: "80%", alignItems: "center" }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>Adicionar Tarefa</Text>
      </TouchableOpacity>

   
      <FlatList
        data={inputList}
        keyExtractor={(item, index) => index.toString()}
        style={{ width: "80%" }}
        renderItem={({ item }) => (
          <View style={{ 
            backgroundColor: "white", 
            padding: 15, 
            marginBottom: 10, 
            borderRadius: 8,
            elevation: 2
          }}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
            <Text style={{ fontSize: 14, color: "gray", marginTop: 5 }}>Criado em: {item.createdAt}</Text>
          </View>
        )}
      />
    </View>
  );
}