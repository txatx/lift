package com.txatx.healthconnect;

import android.util.Log;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.JSObject;

@CapacitorPlugin(name = "HealthConnect")
public class HealthConnectPlugin extends Plugin {

    @Override
    public void load() {
        Log.d("HealthConnect", "Plugin loaded (Java)");
    }

    @com.getcapacitor.PluginMethod
    public void getSteps(PluginCall call) {
        // Solo ejemplo, devuelve un número fijo
        JSObject result = new JSObject();
        result.put("steps", 1234);
        call.resolve(result);
    }
}
