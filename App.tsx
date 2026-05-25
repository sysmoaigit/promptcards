import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useState, useCallback } from 'react';

const Tab = createBottomTabNavigator();

const CATEGORIES = ['Marketing', 'Coding', 'Writing', 'Business', 'Design', 'Social Media', 'SEO', 'Productivity'];
const SAMPLE_PROMPTS = [
  { id: '1', title: 'Product Launch Email', category: 'Marketing', content: 'Write a compelling product launch email for [product]. Include: hook, benefits, social proof, CTA. Tone: [professional/casual].', premium: false },
  { id: '2', title: 'React Component Generator', category: 'Coding', content: 'Create a reusable React component for [feature]. Include: TypeScript types, error handling, loading state, accessibility. Use [styling approach].', premium: false },
  { id: '3', title: 'SEO Blog Post', category: 'Writing', content: 'Write an SEO-optimized blog post about [topic]. Target keyword: [keyword]. Include: H2/H3 structure, meta description, internal linking suggestions.', premium: false },
  { id: '4', title: 'Business Pitch Deck Outline', category: 'Business', content: 'Create a 10-slide pitch deck outline for [company]. Include: problem, solution, market size, business model, traction, team, ask.', premium: false },
  { id: '5', title: 'UI/UX Review Prompt', category: 'Design', content: 'Review this UI design: [describe/paste]. Analyze: visual hierarchy, color accessibility, spacing consistency, CTA clarity. Suggest 3 improvements.', premium: false },
  { id: '6', title: 'Instagram Carousel Script', category: 'Social Media', content: 'Create a 5-slide Instagram carousel about [topic]. Slide 1: Hook. Slides 2-4: Value points. Slide 5: CTA. Include caption with hashtags.', premium: false },
  { id: '7', title: 'Customer Support Bot Script', category: 'Business', content: 'Write a customer support chatbot flow for [business]. Cover: greeting, FAQ routing, escalation path, tone guidelines. Include empathy phrases.', premium: true },
  { id: '8', title: 'Database Schema Designer', category: 'Coding', content: 'Design a PostgreSQL schema for [app type]. Include: tables, relationships, indexes, RLS policies. Output: SQL DDL with comments.', premium: true },
  { id: '9', title: 'YouTube Video Script', category: 'Social Media', content: 'Write a YouTube video script for [topic]. Structure: hook (first 5s), problem, solution, demonstration, results, CTA. Duration: [5/10/15] min.', premium: false },
  { id: '10', title: 'LinkedIn Thought Leadership', category: 'Writing', content: 'Write a LinkedIn post about [topic]. Style: personal experience + insight + actionable takeaway. Length: 1,200 characters. Include 3 relevant hashtags.', premium: false },
  { id: '11', title: 'AI Feature Spec Template', category: 'Business', content: 'Write an AI feature specification for [feature]. Include: user story, acceptance criteria, model requirements, latency budget, fallback behavior, ethical considerations.', premium: true },
  { id: '12', title: 'Copywriting A/B Test', category: 'Marketing', content: 'Generate 3 variants of [copy element] for A/B testing. For each: headline, body, CTA. Explain the psychological principle behind each variant.', premium: true },
];

function PromptsScreen() {
  const [category, setCategory] = useState<string | null>(null);
  const filtered = category ? SAMPLE_PROMPTS.filter(p => p.category === category) : SAMPLE_PROMPTS;

  return (
    <View style={s.container}>
      <FlatList horizontal data={CATEGORIES} style={{ maxHeight: 44, marginVertical: 8 }}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={[s.pill, category === item && s.pillActive]} onPress={() => setCategory(category === item ? null : item)}>
            <Text style={[s.pillText, category === item && s.pillTextActive]}>{item}</Text>
          </TouchableOpacity>
        )} keyExtractor={i => i}
      />
      <FlatList data={filtered} contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={s.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={s.cardTitle}>{item.title}</Text>
              {item.premium && <Text style={s.premiumBadge}>PRO</Text>}
            </View>
            <Text style={s.cardContent} numberOfLines={3}>{item.content}</Text>
            <View style={{ flexDirection: 'row', marginTop: 12, gap: 8 }}>
              <TouchableOpacity style={s.copyBtn}><Text style={s.copyBtnText}>📋 Copy</Text></TouchableOpacity>
              <TouchableOpacity style={s.useBtn}><Text style={s.useBtnText}>✨ Use</Text></TouchableOpacity>
            </View>
          </TouchableOpacity>
        )} keyExtractor={p => p.id}
      />
    </View>
  );
}

function SearchScreen() {
  const [q, setQ] = useState('');
  const results = q.length > 1 ? SAMPLE_PROMPTS.filter(p => p.title.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase())) : [];
  return (
    <View style={s.container}>
      <TextInput style={s.input} placeholder="Search prompts..." placeholderTextColor="#64748B" value={q} onChangeText={setQ} autoFocus />
      <FlatList data={results} contentContainerStyle={{ padding: 16 }} renderItem={({ item }) => (
        <TouchableOpacity style={s.card}><Text style={s.cardTitle}>{item.title}</Text><Text style={s.cardContent} numberOfLines={2}>{item.content}</Text></TouchableOpacity>
      )} keyExtractor={p => p.id} />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Tab.Navigator screenOptions={{ headerStyle: { backgroundColor: '#0F172A' }, headerTintColor: '#F8FAFC', tabBarStyle: { backgroundColor: '#0F172A', borderTopColor: '#1E293B' }, tabBarActiveTintColor: '#A78BFA', tabBarInactiveTintColor: '#64748B' }}>
          <Tab.Screen name="Prompts" component={PromptsScreen} options={{ title: 'SYSmoAI Prompts', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>💬</Text> }} />
          <Tab.Screen name="Search" component={SearchScreen} options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>🔍</Text> }} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  input: { backgroundColor: '#1E293B', color: '#F8FAFC', fontSize: 16, margin: 16, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#334155' },
  pill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#1E293B', marginRight: 8 },
  pillActive: { backgroundColor: '#A78BFA' },
  pillText: { color: '#94A3B8', fontSize: 13, fontWeight: '600' },
  pillTextActive: { color: '#0F172A' },
  card: { backgroundColor: '#1E293B', borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  cardTitle: { color: '#F8FAFC', fontSize: 17, fontWeight: '700' },
  cardContent: { color: '#94A3B8', fontSize: 14, marginTop: 8, lineHeight: 20 },
  premiumBadge: { backgroundColor: '#A78BFA', color: '#0F172A', fontSize: 11, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  copyBtn: { backgroundColor: '#334155', borderRadius: 8, padding: 10, flex: 1, alignItems: 'center' },
  copyBtnText: { color: '#F8FAFC', fontWeight: '600', fontSize: 13 },
  useBtn: { backgroundColor: '#A78BFA', borderRadius: 8, padding: 10, flex: 1, alignItems: 'center' },
  useBtnText: { color: '#0F172A', fontWeight: '600', fontSize: 13 },
});
