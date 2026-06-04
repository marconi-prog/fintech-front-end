import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { C } from '../theme';

export const Field = ({ label, placeholder, secure, value, onChangeText }) => (
  <View style={styles.fieldWrap}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <TextInput
      style={styles.fieldInput}
      placeholder={placeholder}
      placeholderTextColor={C.textDim}
      secureTextEntry={secure}
      value={value}
      onChangeText={onChangeText}
    />
  </View>
);

const styles = StyleSheet.create({
  fieldWrap: { marginBottom: 16 },
  fieldLabel: { color: C.textMuted, fontSize: 13, marginBottom: 8, fontWeight: '500' },
  fieldInput: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, color: C.text, fontSize: 15 },
});