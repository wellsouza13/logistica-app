import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { login as loginService } from '../../services/loginService';

export default function Login() {
  const router = useRouter();
  const [matricula, setMatricula] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = async () => {
    if (matricula.trim() === '' || senha.trim() === '') {
      Alert.alert('Erro', 'Preencha matrícula e senha.');
      return;
    }
    try {
      const data = await loginService(matricula, senha);
      // Aqui você pode salvar o token ou dados do usuário, se necessário
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Erro', error?.response?.data?.message || 'Falha no login. Verifique suas credenciais.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login do Motorista</Text>
      <TextInput
        placeholder="Matrícula"
        value={matricula}
        onChangeText={setMatricula}
        style={styles.input}
        keyboardType="numeric"
      />
      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        style={styles.input}
        secureTextEntry
      />
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, marginBottom: 32, textAlign: 'center' },
  input: {
    borderWidth: 1, borderColor: '#ccc',
    borderRadius: 8, paddingHorizontal: 16,
    paddingVertical: 12, marginBottom: 16,
  },
});
