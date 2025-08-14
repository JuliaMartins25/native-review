import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Home() {
    return (
        <View style={StyleSheet.container}>
            <Text style={StyleSheet.titulo}>ℹ️ Sobre o App</Text>
            <Link href="/"asChild>
            <Button title="🔙Voltar para Home" />
            </Link>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    titulo: {
        fontSize: 20,
        fontWeight: "bold",
    },
});