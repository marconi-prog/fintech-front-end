import React, { useState } from 'react';
import { View, Text, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { C } from '../theme';
import { Btn } from '../components/Btn';
import { Field } from '../components/Field';

export default function RegisterScreen({ nav }) {
  const [name, setName] = useState('');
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
        <Text style={styles.title}>Criar conta</Text>
        <Text style={styles.sub}>Preencha os campos abaixo para começar</Text>
        <Field label="Nome completo" placeholder="João Silva" value={name} onChangeText={setName} />
        <Field label="E-mail" placeholder="seu@email.com" value={email} onChangeText={setEmail} />
        <Field label="Senha" placeholder="Mín. 8 caracteres" secure value={pass} onChangeText={setPass} />
        <View style={styles.strengthRow}>
          <View style={[styles.strengthBar, { backgroundColor: pass.length > 7 ? C.success : C.border }]} />
          <View style={[styles.strengthBar, { backgroundColor: pass.length > 10 ? C.success : C.border }]} />
          <View style={[styles.strengthBar, { backgroundColor: pass.length > 13 ? C.success : C.border }]} />
          <Text style={styles.strengthLabel}>{pass.length === 0 ? 'Crie uma senha forte' : pass.length < 8 ? 'Fraca' : pass.length < 11 ? 'Média' : 'Forte'}</Text>
        </View>
        <Btn label="Criar conta" onPress={() => nav('home')} style={{ marginTop: 12 }} />
        <Text style={styles.switchText}>Já tem conta? <Text style={{ color: C.accentLight }} onPress={() => nav('login')}>Entrar</Text></Text>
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
  strengthRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  strengthBar: { height: 3, flex: 1, borderRadius: 2 },
  strengthLabel: { color: C.textDim, fontSize: 12, marginLeft: 4 },
  switchText: { textAlign: 'center', color: C.textMuted, fontSize: 14, marginTop: 24 },
});