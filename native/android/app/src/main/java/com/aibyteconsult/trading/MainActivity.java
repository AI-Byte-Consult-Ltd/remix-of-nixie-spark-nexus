package com.aibyteconsult.trading;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // The app's own plugin for the home-screen widget (src/app-native/features.ts).
        registerPlugin(WidgetPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
