// screens/ContactsScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { getWAContacts } from '../utils/utils';
import { RefreshCcwIcon } from 'lucide-react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { BottomTabParamList } from '../navigation/BottomTabs';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../types/navigation';

type Props = BottomTabScreenProps<BottomTabParamList, 'Contacts'>;
type StackNav = StackNavigationProp<RootStackParamList, 'Main'>;

export default function ContactsScreen({ navigation }: Props) {
  const [contacts, setContacts] = useState<{ name: string; phone: string }[]>(
    [],
  );
  const [search, setSearch] = useState('');
   const stackNav = useNavigation<StackNav>();

  useEffect(() => {
    (async () => {
      const list = await getWAContacts();
      setContacts(list);
    })();
  }, []);

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 12 }}>
        Select Contact
      </Text>
      <TextInput
        placeholder="Search contact..."
        value={search}
        onChangeText={setSearch}
        style={{
          borderWidth: 1,
          borderColor: '#ddd',
          borderRadius: 12,
          padding: 10,
          marginBottom: 12,
        }}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              padding: 14,
              backgroundColor: '#f8f8f8',
              borderRadius: 10,
              marginBottom: 8,
            }}
            onPress={() => stackNav.navigate('Schedule', { contact: item })}
          >
            <Text style={{ fontSize: 16, fontWeight: '500' }}>{item.name}</Text>
            <Text style={{ fontSize: 13, color: '#888' }}>{item.phone}</Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={{
          position: 'absolute',
          bottom: 24,
          right: 24,
          backgroundColor: '#25D366',
          padding: 16,
          borderRadius: 50,
          elevation: 5,
        }}
      >
        <RefreshCcwIcon color={'#fff'} size={24} />
      </TouchableOpacity>
    </View>
  );
}
