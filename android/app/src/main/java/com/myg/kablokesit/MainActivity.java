package com.myg.kablokesit;

import android.app.Activity;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.webkit.WebViewAssetLoader;

/** Ortak web klasörünü APK içinden açar. Https adresi, kopyalama ve kalıcı kayıt için gereklidir. */
public class MainActivity extends Activity {
    private static final String URL = "https://" + WebViewAssetLoader.DEFAULT_DOMAIN + "/index.html";
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return loader.shouldInterceptRequest(r.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return !WebViewAssetLoader.DEFAULT_DOMAIN.equals(r.getUrl().getHost());
            }
        });
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundResource(R.color.hero);
        root.addView(web);
        // Android 15+ uygulamayı durum çubuğunun altına çizer; içerik çubuklar ve klavye kadar içeri alınır.
        if (Build.VERSION.SDK_INT >= 30) root.setOnApplyWindowInsetsListener((v, i) -> {
            Insets b = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(b.left, b.top, b.right, b.bottom);
            return WindowInsets.CONSUMED;
        });
        else root.setFitsSystemWindows(true);
        setContentView(root);
        if (state == null || web.restoreState(state) == null) web.loadUrl(URL);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
