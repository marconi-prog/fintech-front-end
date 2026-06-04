import React, { useState } from 'react';
import { View, Text, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { C } from '../theme';
import { Btn } from '../components/Btn';
import { Field } from '../components/Field';

export default function LoginScreen({ nav }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={() => nav('splash')} style={styles.back}>
          <Text style={styles.backArrow}>←</Text>
          <Text style={styles.backLabel}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Bem-vindo de volta</Text>
        <Text style={styles.sub}>Entre com sua conta para continuar</Text>
        <Field label="E-mail" placeholder="seu@email.com" value={email} onChangeText={setEmail} />
        <Field label="Senha" placeholder="••••••••" secure value={pass} onChangeText={setPass} />
        <TouchableOpacity style={styles.forgotWrap}>
          <Text style={styles.forgot}>Esqueceu a senha?</Text>
        </TouchableOpacity>
        <Btn label="Entrar" onPress={() => nav('home')} style={{ marginTop: 8 }} />
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>ou</Text>
          <View style={styles.dividerLine} />
        </View>
        <Btn label="Continuar com Google" variant="outline" onPress={() => nav('home')} />
        <Text style={styles.switchText}>Não tem conta? <Text style={{ color: C.accentLight }} onPress={() => nav('register')}>Cadastre-se</Text></Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  container: { paddingHorizontal: 24, paddingBottom: 40 },
  back: { flexDirection: 'row', alignItems: 'center', marginTop: 16, marginBottom: 32 },
  backArrow: { color: C.accentLight, fontSize: 20, marginRight: 6 },
  backLabel: { color: C.accentLight, fontSize: 15 },
  title: { fontSize: 28, fontWeight: '700', color: C.text, marginBottom: 8, letterSpacing: -0.5 },
  sub: { fontSize: 15, color: C.textMuted, marginBottom: 32, lineHeight: 22 },
  forgotWrap: { alignItems: 'flex-end', marginBottom: 24 },
  forgot: { color: C.accentLight, fontSize: 14 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 24 },
  dividerLine: { flex: 1, height: 1, backgroundColor: C.border },
  dividerText: { color: C.textDim, fontSize: 13, marginHorizontal: 16 },
  switchText: { textAlign: 'center', color: C.textMuted, fontSize: 14, marginTop: 24 },
});