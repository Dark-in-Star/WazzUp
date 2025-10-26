// utils/utils.ts
import { NativeModules, PermissionsAndroid, Platform } from 'react-native';
import { Linking } from 'react-native';
import Contacts from 'react-native-contacts';

const { MessageScheduler } = NativeModules;

// Define a TypeScript interface for your native module
interface MessageSchedulerInterface {
  scheduleWhatsApp: (phone: string, message: string, when: number) => void;
}

// Type cast the Native Module
const MessageSchedulerModule = MessageScheduler as MessageSchedulerInterface;

/**
 * Schedule a WhatsApp message using native module
 * @param phone - Recipient's phone number with country code (e.g. +919876543210)
 * @param message - Message text to send
 * @param when - UNIX timestamp (in ms) of when to send
 */
export async function scheduleWhatsApp(
  phone: string,
  message: string,
  when: number,
): Promise<void> {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );

      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        console.warn('Notification permission not granted');
      }
    } catch (err) {
      console.error('Permission request failed:', err);
    }
  }

  try {
    MessageSchedulerModule.scheduleWhatsApp(phone, message, when);
  } catch (err) {
    console.error('Failed to schedule WhatsApp message:', err);
  }
}

/**
 * Checks if WhatsApp is installed on the device for a given phone number.
 * @param {string} phone - Recipient's phone number with country code (e.g. +919876543210)
 * @return {Promise<boolean>} A promise resolving to a boolean indicating if WhatsApp is installed for the given phone number.
 */
export async function checkWhatsAppInstalled(phone: string) {
  const url = `whatsapp://send?phone=${phone}`;
  const canOpen = await Linking.canOpenURL(url);
  return canOpen;
}

/**
 * Retrieves a list of contacts with WhatsApp installed on their device.
 * @return {Promise<Contacts.Contact[]>} A promise resolving to an array of contacts with WhatsApp installed.
 */
export async function getWAContacts() {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
    );
    if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
      console.warn('Permission denied to read contacts');
      return [];
    }
  }

  const contacts: Contacts.Contact[] = await Contacts.getAll();
  const formattedContacts = contacts.map((c: Contacts.Contact) => ({
    name: c.displayName as string,
    phone: c.phoneNumbers?.[0]?.number || ('' as string),
  }));

  const waContacts = [];

  for (const contact of formattedContacts) {
    if (await checkWhatsAppInstalled(contact.phone)) {
      waContacts.push(contact);
    }
  }

  return waContacts;
}
