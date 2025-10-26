package com.wazzup.contact

import android.content.ContentResolver
import android.database.Cursor
import android.provider.ContactsContract
import com.facebook.react.bridge.*

class WhatsAppContactsModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "WhatsAppContactsModule"
    }

    @ReactMethod
    fun getWhatsAppContacts(promise: Promise) {
        val contactsList = Arguments.createArray()
        try {
            val resolver: ContentResolver = reactApplicationContext.contentResolver

            val projection = arrayOf(
                ContactsContract.Data.DISPLAY_NAME,
                ContactsContract.Data.DATA1 // phone number
            )

            val selection = "${ContactsContract.Data.MIMETYPE} = ?"
            val selectionArgs = arrayOf("vnd.android.cursor.item/vnd.com.whatsapp.profile")

            val cursor: Cursor? = resolver.query(
                ContactsContract.Data.CONTENT_URI,
                projection,
                selection,
                selectionArgs,
                null
            )

            cursor?.use {
                while (it.moveToNext()) {
                    val name = it.getString(it.getColumnIndexOrThrow(ContactsContract.Data.DISPLAY_NAME))
                    val phone = it.getString(it.getColumnIndexOrThrow(ContactsContract.Data.DATA1))
                    val contactMap = Arguments.createMap()
                    contactMap.putString("name", name)
                    contactMap.putString("phone", phone)
                    contactsList.pushMap(contactMap)
                }
            }

            promise.resolve(contactsList)
        } catch (e: Exception) {
            promise.reject("ERROR_FETCHING_CONTACTS", e)
        }
    }
}
