import React, { useRef, useState, useEffect, useCallback } from 'react';
import { AppState, BackHandler, View, Text, Pressable, ActivityIndicator, StyleSheet, Linking, useColorScheme } from 'react-native';
import { WebView } from 'react-native-webview';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

const APP_URL = 'https://dompet-anan-ocil-v2.netlify.app';
const VERSION_CODE = __VERSION_CODE__;
const VERSION_URL = '__VERSION_URL__';
const HOST = 'dompet-anan-ocil-v2.netlify.app';

function Shell() {
  const insets = useSafeAreaInsets();
  const dark = useColorScheme() === 'dark';
  const ref = useRef(null);
  const [canBack, setCanBack] = useState(false);
  const [err, setErr] = useState(false);
  const [load, setLoad] = useState(true);
  const [key, setKey] = useState(0);
  const [upd, setUpd] = useState(null);
  const cek = useCallback(async () => {
    try {
      const c = new AbortController(); const t = setTimeout(() => c.abort(), 8000);
      const res = await fetch(VERSION_URL + '?t=' + Date.now(), { signal: c.signal, headers: { 'Cache-Control': 'no-cache' } });
      clearTimeout(t);
      if (!res.ok) return;
      const j = await res.json();
      if (j && Number(j.versionCode) > VERSION_CODE && j.apkUrl) setUpd(j);
    } catch (e) {}
  }, []);
  useEffect(() => {
    cek();
    const sub = AppState.addEventListener('change', (st) => { if (st === 'active') cek(); });
    return () => sub.remove();
  }, [cek]);
  const bg = dark ? '#0d1526' : '#eef3fa';
  const fg = dark ? '#e8ecf6' : '#14213d';

  useEffect(() => {
    const h = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canBack && ref.current) { ref.current.goBack(); return true; }
      return false;
    });
    return () => h.remove();
  }, [canBack]);

  const allow = useCallback((r) => {
    const m = /^https?:\/\/([^/?#]+)/i.exec(r.url);
    if (!m) return true;
    const h = m[1].toLowerCase();
    if (h === HOST || h.endsWith('.supabase.co') || h.endsWith('.supabase.in') || h === 'fonts.googleapis.com' || h === 'fonts.gstatic.com') return true;
    Linking.openURL(r.url);
    return false;
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: bg, paddingTop: insets.top, paddingBottom: insets.bottom, paddingLeft: insets.left, paddingRight: insets.right }}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      {upd && (
        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerT}>Ada pembaruan {upd.versionName}</Text>
            {!!upd.notes && <Text style={styles.bannerS} numberOfLines={2}>{upd.notes}</Text>}
          </View>
          <Pressable style={styles.bannerBtn} onPress={() => Linking.openURL(upd.apkUrl)}><Text style={styles.btnText}>Perbarui</Text></Pressable>
          <Pressable onPress={() => setUpd(null)} style={{ padding: 8 }}><Text style={{ color: '#fff', opacity: 0.8 }}>Nanti</Text></Pressable>
        </View>
      )}
      {!err && (
        <WebView
          key={key}
          ref={ref}
          source={{ uri: 'file:///android_asset/web/index.html' }}
          originWhitelist={['*']}
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          mixedContentMode="always"
          style={{ flex: 1, backgroundColor: bg }}
          javaScriptEnabled
          domStorageEnabled
          cacheEnabled
          sharedCookiesEnabled
          thirdPartyCookiesEnabled
          setSupportMultipleWindows={false}
          overScrollMode="never"
          onNavigationStateChange={(s) => setCanBack(s.canGoBack)}
          onLoadStart={() => setLoad(true)}
          onLoadEnd={() => setLoad(false)}
          onError={() => setErr(true)}
          onHttpError={(e) => { if (e.nativeEvent.statusCode >= 500) setErr(true); }}
          onShouldStartLoadWithRequest={allow}
        />
      )}
      {load && !err && (
        <View style={styles.center} pointerEvents="none">
          <ActivityIndicator size="large" color="#2f6bdb" />
        </View>
      )}
      {err && (
        <View style={styles.center}>
          <Text style={[styles.title, { color: fg }]}>Belum tersambung</Text>
          <Text style={{ color: fg, opacity: 0.7, marginBottom: 18 }}>Cek koneksi internet, lalu coba lagi.</Text>
          <Pressable style={styles.btn} onPress={() => { setErr(false); setLoad(true); setKey((k) => k + 1); }}>
            <Text style={styles.btnText}>Coba lagi</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Shell />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  center: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 6 },
  btn: { backgroundColor: '#2f6bdb', paddingHorizontal: 22, paddingVertical: 12, borderRadius: 12 },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#2f6bdb', paddingHorizontal: 14, paddingVertical: 10 },
  bannerT: { color: '#fff', fontWeight: '700' },
  bannerS: { color: '#fff', opacity: 0.85, fontSize: 12 },
  bannerBtn: { backgroundColor: '#14213d', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20 },
  btnText: { color: '#fff', fontWeight: '600' },
});
