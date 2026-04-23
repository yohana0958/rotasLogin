import { StatusBar } from 'expo-status-bar';
import { Text, View, TextInput, Image } from 'react-native';
import styles from './css/style';

export default function Login() {
  return (
    <View style={styles.container}>

      <Image 
        source={require('../assets/sesisenai.png')} 
        style={styles.logo}
      />
      <Text style={styles.label}>LOGIN:</Text>
      <TextInput 
        placeholder="Insira seu CPF" 
        style={styles.input} 
      />
      <Text style={styles.label}>SENHA:</Text>
      <TextInput 
        placeholder="Insira sua senha" 
        style={styles.input} 
        secureTextEntry
      />
      <Text style={styles.link}>cadastrar</Text>
      <Text style={styles.link}>esqueci a senha</Text>

      <Text style={styles.button}>ENTRAR</Text>

      <StatusBar style="auto" />
    </View>
  );
}