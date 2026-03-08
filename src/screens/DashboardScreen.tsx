import React from 'react';
import {ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, FontSize, Spacing, Radius } from '../constants/theme';

const DashboardScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.primaryLight }}>
      <ScrollView contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.name}>Krupal</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 20 }}>⚡</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: Colors.primary }]}>
            <Text style={styles.statValue}>128</Text>
            <Text style={styles.statLabel}>Tasks Done</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: Colors.primary }]}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>In Progress</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: Colors.primary }]}>
            <Text style={styles.statValue}>6</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {activities.map((item, index) => (
          <View key={index} style={styles.activityCard}>
            <View style={[styles.activityIcon, { backgroundColor: item.color + '20' }]}>
              <Text style={{ fontSize: 18 }}>{item.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.activityTitle}>{item.title}</Text>
              <Text style={styles.activityTime}>{item.time}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: item.color + '20' }]}>
              <Text style={[styles.badgeText, { color: item.color }]}>{item.status}</Text>
            </View>
          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
};

const activities = [
  { icon: '🚀', title: 'Project Veloce launched',  time: '2 mins ago',  status: 'Done',    color: Colors.red  },
  { icon: '🎨', title: 'UI Design review',          time: '1 hour ago',  status: 'Review',  color: Colors.primary  },
  { icon: '🐛', title: 'Bug fix on login screen',   time: '3 hours ago', status: 'Fixed',   color: Colors.red  },
  { icon: '📦', title: 'New package installed',     time: 'Yesterday',   status: 'Done',    color: Colors.primary  },
  { icon: '⚠️', title: 'API rate limit warning',    time: 'Yesterday',   status: 'Pending', color: Colors.red},
];

const styles = StyleSheet.create({
  scroll:         { padding: Spacing.xl },
  header:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xl },
  greeting:       { fontSize: FontSize.sm, color: Colors.gray, fontWeight: '500' },
  name:           { fontSize: FontSize.xl, color: Colors.text, fontWeight: '800', marginTop: 2 },
  avatar:         { width: 48, height: 48, borderRadius: Radius.full, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  statsRow:       { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.xl },
  statCard:       { flex: 1, borderRadius: Radius.md, padding: Spacing.md, alignItems: 'center' },
  statValue:      { fontSize: FontSize.xl, fontWeight: '800', color: Colors.text },
  statLabel:      { fontSize: FontSize.xs, color: Colors.gray, marginTop: 4, textAlign: 'center' },
  sectionTitle:   { fontSize: FontSize.lg, fontWeight: '700', color: Colors.text, marginBottom: Spacing.md },
  activityCard:   { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primary, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.gray1, gap: Spacing.md },
  activityIcon:   { width: 42, height: 42, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  activityTitle:  { fontSize: FontSize.sm, color: Colors.text, fontWeight: '600' },
  activityTime:   { fontSize: FontSize.xs, color: Colors.gray, marginTop: 2 },
  badge:          { paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: Radius.full },
  badgeText:      { fontSize: FontSize.xs, fontWeight: '700' },
});

export default DashboardScreen;