package com.wazzup.scheduler

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import android.util.Log

class WhatsAppTriggerReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        val phone = intent.getStringExtra("phone") ?: return
        val message = intent.getStringExtra("message") ?: return

        // ✅ Always show notification on Android 12+ (background launch policy)
        val channelId = "whatsapp_scheduler_channel"
        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                channelId,
                "WhatsApp Scheduler",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Alerts for scheduled WhatsApp messages"
            }
            nm.createNotificationChannel(channel)
        }

        val notif = NotificationCompat.Builder(context, channelId)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle("Scheduled WhatsApp Message")
            .setContentText("Sending to $phone: $message")
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .build()

        NotificationManagerCompat.from(context).notify(System.currentTimeMillis().toInt(), notif)

        // ✅ Attempt to open WhatsApp
        try {
            val uri = Uri.parse("https://wa.me/${phone.replace("+", "")}?text=${Uri.encode(message)}")
            val launch = Intent(Intent.ACTION_VIEW, uri).apply {
                setPackage("com.whatsapp")
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(launch)
        } catch (e: Exception) {
            Log.e("WhatsAppTrigger", "Error opening WhatsApp", e)
        }
    }
}
