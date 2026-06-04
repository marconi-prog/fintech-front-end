import React from 'react';
import { View, Text, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { C } from '../theme';
import { Btn } from '../components/Btn';

const menuItems = [
  { icon: '◈', label: 'Meus projetos', detail: '12 ativos' },
  { icon: '◉', label: 'Notificações', detail: '3 novas' },
  { icon: '⚙', label: 'Configurações', detail: '' },
  { icon: '🔒', label: 'Privacidade', detail: '' },
  { icon: '?', label: 'Suporte', detail: '' },
];

export default function ProfileScreen({ nav }) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => nav('home')} style={styles.back}>
            <Text style={styles.backArrow}>←</Text>
            <Text style={styles.backLabel}>Home</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Perfil</Text>
          <View style={{ width: 60 }} />
        </View>
        <View style={styles.profileCard}>
          <View style={styles.avatarLg}><Text style={styles.avatarText}>D</Text></View>
          <Text style={styles.name}>Dionesio</Text>
          <Text style={styles.email}>dionesio@email.com</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>PRO</Text></View>
        </View>
        <View style={styles.statsRow}>
          {[{ label: 'Projetos', value: '12' }, { label: 'Concluídas', value: '31' }, { label: 'Dias ativo', value: '47' }].map((s) => (
            <View key={s.label} style={styles.statItem}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Menu</Text>
        {menuItems.map((m, i) => (
          <TouchableOpacity key={i} style={styles.menuRow} activeOpacity={0.7}>
            <Text style={styles.menuIcon}>{m.icon}</Text>
            <Text style={styles.menuLabel}>{m.label}</Text>
            <Text style={styles.menuDetail}>{m.detail}</Text>
            <Text style={styles.menuChevron}>›</Text>
          </TouchableOpacity>
        ))}
        <Btn label="Sair da conta" variant="ghost" onPress={() => nav('splash')} style={styles.logoutBtn} />
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 16 },
  back: { flexDirection: 'row', alignItems: 'center' },
  backArrow: { color: C.accentLight, fontSize: 20, marginRight: 6 },
  backLabel: { color: C.accentLight, fontSize: 15 },
  headerTitle: { color: C.text, fontSize: 17, fontWeight: '600' },
  profileCard: { alignItems: 'center', paddingVertical: 32, paddingHorizontal: 24 },
  avatarLg: { width: 88, height: 88, borderRadius: 44, backgroundColor: C.accentDim, borderWidth: 2, borderColor: C.accent, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  avatarText: { color: C.accentLight, fontSize: 36, fontWeight: '700' },
  name: { color: C.text, fontSize: 22, fontWeight: '700', marginBottom: 4 },
  email: { color: C.textMuted, fontSize: 14, marginBottom: 12 },
  badge: { backgroundColor: C.accentDim, borderWidth: 1, borderColor: C.accent, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 3 },
  badgeText: { color: C.accentLight, fontSize: 11, fontWeight: '700', letterSpacing: 1.5 },
  statsRow: { flexDirection: 'row', marginHorizontal: 24, backgroundColor: C.card, borderRadius: 16, borderWidth: 1, borderColor: C.border, marginBottom: 28 },
  statItem: { flex: 1, alignItems: 'center', paddingVertical: 20 },
  statValue: { color: C.text, fontSize: 22, fontWeight: '700' },
  statLabel: { color: C.textMuted, fontSize: 12, marginTop: 4 },
  sectionTitle: { color: C.textMuted, fontSize: 12, fontWeight: '600', letterSpacing: 1.2, textTransform: 'uppercase', paddingHorizontal: 24, marginBottom: 14 },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: C.border },
  menuIcon: { fontSize: 18, color: C.accent, marginRight: 14, width: 24 },
  menuLabel: { flex: 1, color: C.text, fontSize: 15 },
  menuDetail: { color: C.textMuted, fontSize: 13, marginRight: 10 },
  menuChevron: { color: C.textDim, fontSize: 20 },
  logoutBtn: { marginHorizontal: 24, marginTop: 24, borderColor: C.dangerDim },
});