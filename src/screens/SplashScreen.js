import React from 'react';
import { View, Text, SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { C } from '../theme';
import { Btn } from '../components/Btn';

export default function SplashScreen({ nav }) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <View style={styles.content}>
        <View style={styles.logoWrap}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>A</Text>
          </View>
          <View style={styles.logoDot} />
        </View>
        <Text style={styles.title}>AppName</Text>
        <Text style={styles.sub}>Gerencie tudo em um só lugar.{'\n'}Simples, rápido e seguro.</Text>
      </View>
      <View style={styles.actions}>
        <Btn label="Entrar" onPress={() => nav('login')} />
        <Btn label="Criar conta" onPress={() => nav('register')} variant="outline" style={{ marginTop: 12 }} />
        <Text style={styles.terms}>Ao continuar, você concorda com nossos <Text style={{ color: C.accentLight }}>Termos de Uso</Text></Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  logoWrap: { position: 'relative', marginBottom: 24 },
  logoCircle: { width: 80, height: 80, borderRadius: 24, backgroundColor: C.accentDim, borderWidth: 1.5, borderColor: C.accent, alignItems: 'center', justifyContent: 'center' },
  logoText: { fontSize: 36, fontWeight: '700', color: C.accent },
  logoDot: { position: 'absolute', bottom: -4, right: -4, width: 18, height: 18, borderRadius: 9, backgroundColor: C.success, borderWidth: 2, borderColor: C.bg },
  title: { fontSize: 32, fontWeight: '700', color: C.text, marginBottom: 12, letterSpacing: -0.5 },
  sub: { fontSize: 16, color: C.textMuted, textAlign: 'center', lineHeight: 24 },
  actions: { paddingHorizontal: 24, paddingBottom: 40 },
  terms: { textAlign: 'center', color: C.textDim, fontSize: 12, marginTop: 20, lineHeight: 18 },
});