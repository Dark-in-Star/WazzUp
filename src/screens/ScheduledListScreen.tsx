// screens/ScheduledListScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ScheduledMessage = {
  contactName: string;
  message: string;
  when: number;
};

export default function ScheduledListScreen() {
  const [items, setItems] = useState<ScheduledMessage[]>([]);

  useEffect(() => {
    (async () => {
      const data = await AsyncStorage.getItem('scheduledMessages');
      setItems(data ? JSON.parse(data) : []);
    })();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 12 }}>
        Scheduled Messages
      </Text>
      <FlatList
        data={items}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 14,
              backgroundColor: '#f8f8f8',
              borderRadius: 10,
              marginBottom: 8,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600' }}>
              {item.contactName}
            </Text>
            <Text style={{ color: '#666', marginTop: 4 }}>{item.message}</Text>
            <Text style={{ color: '#999', marginTop: 4 }}>
              {new Date(item.when).toLocaleString()}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
