// يعدّل إعدادات التطبيق بعد "npx cap add": الشاشة بالعرض فقط، وملء الشاشة بدون شريط الحالة.
// آمن للتشغيل أكثر من مرة. الاستخدام: node scripts/patch-native.mjs android | ios
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const which = process.argv[2];

function android() {
  const manifest = join(root, 'android/app/src/main/AndroidManifest.xml');
  if (!existsSync(manifest)) return console.error('لم أجد مشروع Android. شغّلي أولًا: npx cap add android');
  let m = readFileSync(manifest, 'utf8');
  if (!m.includes('android:screenOrientation')) {
    m = m.replace(/<activity\b/, '<activity\n            android:screenOrientation="sensorLandscape"');
  }
  writeFileSync(manifest, m);
  const styles = join(root, 'android/app/src/main/res/values/styles.xml');
  if (existsSync(styles)) {
    let s = readFileSync(styles, 'utf8');
    if (!s.includes('android:windowFullscreen')) {
      s = s.replace(/(<style name="AppTheme.NoActionBar"[^>]*>)/, '$1\n        <item name="android:windowFullscreen">true</item>\n        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>');
      writeFileSync(styles, s);
    }
  }
  console.log('✓ Android: الشاشة بالعرض + ملء الشاشة');
}

function ios() {
  const plist = join(root, 'ios/App/App/Info.plist');
  if (!existsSync(plist)) return console.error('لم أجد مشروع iOS. شغّلي أولًا: npx cap add ios (على جهاز Mac)');
  let p = readFileSync(plist, 'utf8');
  const landscape = '<array>\n\t\t<string>UIInterfaceOrientationLandscapeLeft</string>\n\t\t<string>UIInterfaceOrientationLandscapeRight</string>\n\t</array>';
  p = p.replace(/(<key>UISupportedInterfaceOrientations<\/key>\s*)<array>[\s\S]*?<\/array>/, `$1${landscape}`);
  p = p.replace(/(<key>UISupportedInterfaceOrientations~ipad<\/key>\s*)<array>[\s\S]*?<\/array>/, `$1${landscape}`);
  const add = (key, val) => { if (!p.includes(`<key>${key}</key>`)) p = p.replace(/<dict>/, `<dict>\n\t<key>${key}</key>\n\t${val}`); };
  add('UIStatusBarHidden', '<true/>');
  add('UIViewControllerBasedStatusBarAppearance', '<false/>');
  add('UIRequiresFullScreen', '<true/>');
  writeFileSync(plist, p);
  console.log('✓ iOS: الشاشة بالعرض + بدون شريط الحالة');
}

if (which === 'android') android();
else if (which === 'ios') ios();
else console.error('الاستخدام: node scripts/patch-native.mjs android | ios');
