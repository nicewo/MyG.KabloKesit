using System.Diagnostics;
using System.Reflection;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace MyG.KabloKesit;

/// <summary>Ortak web klasörünü EXE içinden WebView2 ile açar. "--test dosya" sonucu dosyaya yazıp çıkar.</summary>
internal static class Program
{
    private const string Host = "https://kablokesit.example/";

    [STAThread]
    private static void Main(string[] args)
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new MainForm(args is ["--test", var f] ? f : null));
    }

    private sealed class MainForm : Form
    {
        private readonly WebView2 _web = new() { Dock = DockStyle.Fill, DefaultBackgroundColor = Color.FromArgb(0x23, 0x27, 0x2E) };
        private readonly string? _test;

        public MainForm(string? test)
        {
            _test = test;
            Text = "MyG Kablo Kesit";
            BackColor = Color.FromArgb(0x23, 0x27, 0x2E);
            StartPosition = FormStartPosition.CenterScreen;
            AutoScaleMode = AutoScaleMode.Dpi;
            var area = Screen.PrimaryScreen?.WorkingArea.Size ?? new Size(1280, 800);
            Size = new Size(Math.Min(LogicalToDeviceUnits(1240), area.Width), Math.Min(LogicalToDeviceUnits(900), area.Height));
            MinimumSize = new Size(LogicalToDeviceUnits(420), LogicalToDeviceUnits(500));
            using var ico = Assembly.GetExecutingAssembly().GetManifestResourceStream("app.ico")!;
            Icon = new Icon(ico);
            Controls.Add(_web);
            Load += async (_, _) => await StartAsync();
        }

        private async Task StartAsync()
        {
            try
            {
                var data = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "MyG", "KabloKesit");
                var env = await CoreWebView2Environment.CreateAsync(null, _test is null ? data : data + "-test");
                await _web.EnsureCoreWebView2Async(env);
                var core = _web.CoreWebView2;
                core.Settings.AreDevToolsEnabled = false;
                core.Settings.IsStatusBarEnabled = false;
                core.AddWebResourceRequestedFilter(Host + "*", CoreWebView2WebResourceContext.All);
                core.WebResourceRequested += (_, e) => e.Response = Serve(env, new Uri(e.Request.Uri).AbsolutePath);
                core.NavigationStarting += (_, e) => e.Cancel = !e.Uri.StartsWith(Host, StringComparison.Ordinal);
                core.NewWindowRequested += (_, e) => e.Handled = true;
                if (_test is not null) core.NavigationCompleted += async (_, e) =>
                {
                    File.WriteAllText(_test, $"{e.IsSuccess} {await core.ExecuteScriptAsync("document.fonts.ready.then(()=>0),kabloTest()")}");
                    Close();
                };
                core.Navigate(Host + "index.html");
            }
            catch (Exception ex)
            {
                if (_test is not null) { File.WriteAllText(_test, ex.ToString()); Close(); return; }
                if (ex is WebView2RuntimeNotFoundException)
                {
                    if (MessageBox.Show(this, "Bu bilgisayarda Microsoft Edge WebView2 yok. Microsoft'un indirme sayfası açılsın mı?", Text, MessageBoxButtons.YesNo, MessageBoxIcon.Information) == DialogResult.Yes)
                        Process.Start(new ProcessStartInfo("https://developer.microsoft.com/microsoft-edge/webview2/consumer/") { UseShellExecute = true });
                }
                else MessageBox.Show(this, "Uygulama açılamadı: " + ex.Message, Text, MessageBoxButtons.OK, MessageBoxIcon.Error);
                Close();
            }
        }

        private static CoreWebView2WebResourceResponse Serve(CoreWebView2Environment env, string path)
        {
            var s = Assembly.GetExecutingAssembly().GetManifestResourceStream("web" + path);
            if (s is null) return env.CreateWebResourceResponse(null, 404, "Not Found", "");
            var type = Path.GetExtension(path) switch
            {
                ".html" => "text/html; charset=utf-8", ".css" => "text/css", ".js" => "text/javascript",
                ".png" => "image/png", ".woff2" => "font/woff2", ".webmanifest" => "application/manifest+json", _ => "text/plain",
            };
            return env.CreateWebResourceResponse(s, 200, "OK", "Content-Type: " + type);
        }
    }
}
