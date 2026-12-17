package com.aibyteconsult.trading;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Saves the widget text the app sends and redraws every NICS Trading widget. */
@CapacitorPlugin(name = "NicsWidget")
public class WidgetPlugin extends Plugin {
    @PluginMethod
    public void update(PluginCall call) {
        Context context = getContext();
        SharedPreferences.Editor editor = context
            .getSharedPreferences(TradingWidget.PREFS, Context.MODE_PRIVATE)
            .edit();
        editor.putString("title", call.getString("title", "NICS Trading"));
        editor.putString("line1", call.getString("line1", ""));
        editor.putString("line2", call.getString("line2", ""));
        editor.putString("updated", call.getString("updated", ""));
        editor.apply();

        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, TradingWidget.class));
        for (int id : ids) TradingWidget.draw(context, manager, id);
        call.resolve();
    }
}
