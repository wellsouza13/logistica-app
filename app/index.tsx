import { Redirect } from "expo-router";

export default function Index() {
  // Simulação: troque para `true` para testar já logado
  const isLoggedIn = false;

  return isLoggedIn ? (
    <Redirect href="/(tabs)" />
  ) : (
    <Redirect href="/(auth)/login" />
  );
}
