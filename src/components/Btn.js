import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { C } from '../theme';

export const Btn = ({ label, onPress, variant = 'primary', style }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.8}
    style={[
      styles.btn,
      variant === 'primary' && styles.btnPrimary,
      variant === 'outline' && styles.btnOutline,
      variant === 'ghost' && styles.btnGhost,
      style,
    ]}
  >
    <Text style={[styles.btnLabel, variant === 'outline' && { color: C.accent }, variant === 'ghost' && { color: C.textMuted }]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  btn: { borderRadius: 12, paddingVertical: 15, alignItems: 'center', justifyContent: 'center' },
  btnPrimary: { backgroundColor: C.accent },
  btnOutline: { borderWidth: 1.5, borderColor: C.accent },
  btnGhost: { borderWidth: 1, borderColor: C.border },
  btnLabel: { color: C.text, fontSize: 15, fontWeight: '600', letterSpacing: 0.3 },
});