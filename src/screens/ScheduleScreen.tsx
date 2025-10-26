// screens/ScheduleScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { scheduleWhatsApp } from '../utils/utils';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type Props = StackScreenProps<RootStackParamList, 'Schedule'>;

export default function ScheduleScreen({ route, navigation }: Props) {
  const { contact } = route.params;
  const [message, setMessage] = useState('');
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const handleSchedule = () => {
    scheduleWhatsApp(contact.phone, message, date.getTime());
    navigation.navigate('ScheduledList');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 8 }}>Schedule Message</Text>
      <Text style={{ color: '#555', marginBottom: 10 }}>{contact.name}</Text>

      <TextInput
        placeholder="Type your message..."
        value={message}
        onChangeText={setMessage}
        style={{
          borderWidth: 1,
          borderColor: '#ddd',
          borderRadius: 12,
          padding: 10,
          marginBottom: 16,
        }}
        multiline
      />

      <TouchableOpacity
        onPress={() => setShowPicker(true)}
        style={{
          backgroundColor: '#25D366',
          padding: 12,
          borderRadius: 10,
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>
          {date.toLocaleString()}
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="datetime"
          onChange={(_, d) => {
            if (d) setDate(d);
            setShowPicker(false);
          }}
        />
      )}

      <TouchableOpacity
        onPress={handleSchedule}
        style={{
          backgroundColor: '#128C7E',
          padding: 14,
          borderRadius: 10,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '700' }}>Schedule</Text>
      </TouchableOpacity>
    </View>
  );
}
