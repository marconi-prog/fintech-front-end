import React from 'react';
import { View, Text, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { C } from '../theme';
import { Btn } from '../components/Btn';

const { width } = Dimensions.get('window');

const stats = [
  { label: 'Projetos', value: '12', icon: '◈', color: C.accent },
  { label: 'Tarefas', value: '38', icon: '◉', color: C.success },
  { label: 'Pendentes', value: '7', icon: '◎', color: C.warning },
  { label: 'Concluídas', value: '31', icon: '●', color: C.accentLight },
];

const activities = [
  { title: 'Design System atualizado', time: 'Agora há pouco', status: 'success' },
  { title: 'Reunião com cliente', time: '2h atrás', status: 'warning' },
  { title: 'Deploy em produção', time: 'Ontem', status: 'success' },
  { title: 'Bug #203 reportado', time: 'Ontem', status: 'danger' },
];

export default function HomeScreen({ nav }) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greet}>Bom dia 👋</Text>
            <Text style={styles.name}>Dionesio</Text>
          </View>
          <TouchableOpacity onPress={() => nav('profile')} style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.bannerCard}>
          <Text style={styles.bannerTitle}>7 tarefas pendentes</Text>
          <Text style={styles.bannerSub}>Você tem itens que precisam de atenção hoje.</Text>
          <Btn label="Ver tarefas" variant="outline" style={styles.bannerBtn} onPress={() => {}} />
        </View>
        <Text style={styles.sectionTitle}>Visão geral</Text>
        <View style={styles.statsGrid}>
          {stats.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={[styles.statIcon, { color: s.color }]}>{s.icon}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Atividade recente</Text>
        {activities.map((a, i) => (
          <View key={i} style={styles.activityRow}>
            <View style={[styles.activityDot, { backgroundColor: a.status === 'success' ? C.success : a.status === 'warning' ? C.warning : C.danger }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.activityTitle}>{a.title}</Text>
              <Text style={styles.activityTime}>{a.time}</Text>
            </View>
          </View>
        ))}
        <View style={{ height: 32 }} />
      </ScrollView>
      <View style={styles.tabBar}>
        {[{ icon: '⌂', label: 'Home', screen: 'home' }, { icon: '✦', label: 'Projetos', screen: null }, { icon: '◎', label: 'Tarefas', screen: null }, { icon: '◉', label: 'Perfil', screen: 'profile' }].map((t) => (
          <TouchableOpacity key={t.label} style={styles.tabItem} onPress={() => t.screen && nav(t.screen)}>
            <Text style={[styles.tabIcon, t.screen === 'home' && { color: C.accent }]}>{t.icon}</Text>
            <Text style={[styles.tabLabel, t.screen === 'home' && { color: C.accent }]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 24, paddingBottom: 20 },
  greet: { color: C.textMuted, fontSize: 14 },
  name: { color: C.text, fontSize: 24, fontWeight: '700' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.accentDim, borderWidth: 1.5, borderColor: C.accent, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: C.accentLight, fontSize: 18, fontWeight: '700' },
  bannerCard: { marginHorizontal: 24, backgroundColor: C.accentDim, borderWidth: 1, borderColor: C.accent, borderRadius: 16, padding: 20, marginBottom: 28 },
  bannerTitle: { color: C.text, fontSize: 17, fontWeight: '700', marginBottom: 6 },
  bannerSub: { color: C.textMuted, fontSize: 14, lineHeight: 20, marginBottom: 16 },
  bannerBtn: { borderColor: C.accentLight },
  sectionTitle: { color: C.textMuted, fontSize: 12, fontWeight: '600', letterSpacing: 1.2, textTransform: 'uppercase', paddingHorizontal: 24, marginBottom: 14 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 10, marginBottom: 28 },
  statCard: { backgroundColor: C.card, borderRadius: 14, padding: 16, width: (width - 52) / 2, borderWidth: 1, borderColor: C.border },
  statIcon: { fontSize: 20, marginBottom: 10 },
  statValue: { color: C.text, fontSize: 26, fontWeight: '700' },
  statLabel: { color: C.textMuted, fontSize: 13, marginTop: 2 },
  activityRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.border },
  activityDot: { width: 8, height: 8, borderRadius: 4, marginRight: 14 },
  activityTitle: { color: C.text, fontSize: 14, fontWeight: '500', marginBottom: 3 },
  activityTime: { color: C.textDim, fontSize: 12 },
  tabBar: { flexDirection: 'row', backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.border, paddingBottom: 8, paddingTop: 8 },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 6 },
  tabIcon: { fontSize: 20, color: C.textDim, marginBottom: 3 },
  tabLabel: { fontSize: 11, color: C.textDim },
});