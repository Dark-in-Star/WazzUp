@file:Suppress("DEPRECATION")

package com.wazzup.scheduler

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.SystemClock
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class MessageSchedulerModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "MessageScheduler"

    @ReactMethod
    fun scheduleWhatsApp(phone: String, message: String, whenMs: Double) {
        val intent = Intent(reactContext, MessageSchedulerReceiver::class.java).apply {
            putExtra("phone", phone)
            putExtra("message", message)
        }

        val pendingIntent = PendingIntent.getBroadcast(
            reactContext,
            phone.hashCode(),
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val alarmManager = reactContext.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        alarmManager.setExactAndAllowWhileIdle(
            AlarmManager.RTC_WAKEUP,
            whenMs.toLong(),
            pendingIntent
        )
    }
}
