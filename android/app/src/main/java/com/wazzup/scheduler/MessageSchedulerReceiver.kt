package com.wazzup.scheduler

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.widget.Toast

class MessageSchedulerReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val phone = intent.getStringExtra("phone")
        val message = intent.getStringExtra("message")

        // For testing, just show a toast
        Toast.makeText(context, "Send to $phone: $message", Toast.LENGTH_LONG).show()

        // Later, integrate WhatsApp Intent logic here
    }
}
