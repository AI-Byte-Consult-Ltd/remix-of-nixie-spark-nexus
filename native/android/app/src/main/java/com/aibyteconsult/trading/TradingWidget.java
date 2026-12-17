package com.aibyteconsult.trading;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

/**
 * Home-screen widget: latest active signal and the 7-day result, as the app
 * last saw them (WidgetPlugin). Tapping it opens the app. No network here.
 */
public class TradingWidget extends AppWidgetProvider {
    static final String PREFS = "nics_widget";

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        for (int id : ids) draw(context, manager, id);
    }

    static void draw(Context context, AppWidgetManager manager, int id) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.trading_widget);
        views.setTextViewText(R.id.widget_title, prefs.getString("title", "NICS Trading"));
        views.setTextViewText(
            R.id.widget_line1,
            prefs.getString("line1", context.getString(R.string.widget_empty))
        );
        views.setTextViewText(R.id.widget_line2, prefs.getString("line2", ""));
        views.setTextViewText(R.id.widget_updated, prefs.getString("updated", ""));

        Intent open = new Intent(context, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pending = PendingIntent.getActivity(
            context, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_root, pending);
        manager.updateAppWidget(id, views);
    }
}
