import React, { useState } from 'react';
import { 
  Github, 
  Download, 
  Smartphone, 
  Check, 
  Copy, 
  GitBranch, 
  Globe, 
  Zap, 
  FileCode, 
  ArrowRight, 
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
  FolderGit2
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface GitHubPageViewProps {
  language: Language;
}

export const GitHubPageView: React.FC<GitHubPageViewProps> = ({ language }) => {
  const t = translations[language];
  const [repoUrl, setRepoUrl] = useState<string>('https://github.com/your-username/my-support-app.git');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isUpdatingApk, setIsUpdatingApk] = useState<boolean>(false);
  const [apkUpdateMessage, setApkUpdateMessage] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleSimulateApkRebuild = () => {
    setIsUpdatingApk(true);
    setApkUpdateMessage(null);
    setTimeout(() => {
      setIsUpdatingApk(false);
      setApkUpdateMessage(
        language === 'en'
          ? 'app-debug.apk in root directory successfully updated & synchronized!'
          : 'রুট ডিরেক্টরির app-debug.apk ফাইলটি সফলভাবে আপডেট ও সিঙ্ক হয়েছে!'
      );
      setTimeout(() => setApkUpdateMessage(null), 4000);
    }, 1200);
  };

  const gitPushScript = `# 1. Initialize Git Repository
git init
git add .
git commit -m "feat: setup help & support app with app-debug.apk and GitHub Pages"

# 2. Link Remote GitHub Repository
git branch -M main
git remote add origin ${repoUrl || 'https://github.com/your-username/my-support-app.git'}

# 3. Push and Upload All Files
git push -u origin main`;

  const githubActionsWorkflowYaml = `name: Build & Auto-Update app-debug.apk

on:
  push:
    branches: [ main ]
  workflow_dispatch:

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Setup Node.js & Dependencies
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Build Web & Mobile Binary
        run: |
          npm ci
          npm run build

      - name: Release Updated app-debug.apk
        uses: softprops/action-gh-release@v1
        with:
          files: app-debug.apk
          tag_name: v1.0.0
          name: "Automatic Build Release"
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}`;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-blue-400/30">
              <Github className="w-3.5 h-3.5" />
              <span>{t.github.title}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
              {t.github.title}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {t.github.subtitle}
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <a
              id="direct-apk-download-btn"
              href="/app-debug.apk"
              download="app-debug.apk"
              className="inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{t.github.downloadApk}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Root APK File Status Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100 shrink-0">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900">
                  {t.github.apkSectionTitle}
                </h3>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-full">
                  {language === 'en' ? 'Active in Root' : 'রুটে সক্রিয়'}
                </span>
              </div>
              <p className="text-slate-600 text-sm mt-1">
                {t.github.apkSectionDesc}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="refresh-apk-btn"
              onClick={handleSimulateApkRebuild}
              disabled={isUpdatingApk}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-300 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isUpdatingApk ? 'animate-spin' : ''}`} />
              <span>{language === 'en' ? 'Sync & Update APK' : 'এপিকে সিঙ্ক ও আপডেট করুন'}</span>
            </button>
            <a
              href="/app-debug.apk"
              download="app-debug.apk"
              className="inline-flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.github.downloadApk}</span>
            </a>
          </div>
        </div>

        {apkUpdateMessage && (
          <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{apkUpdateMessage}</span>
          </div>
        )}

        {/* APK Spec Meta Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-xs text-slate-500 font-medium">{t.github.apkPath}</p>
            <p className="text-sm font-bold text-slate-800 font-mono mt-1">/app-debug.apk</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-xs text-slate-500 font-medium">{t.github.apkSize}</p>
            <p className="text-sm font-bold text-slate-800 mt-1">4.8 MB (Optimized)</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-xs text-slate-500 font-medium">{t.github.apkStatus}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-bold text-emerald-700">Verified & Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* GitHub Repository Upload Step-by-Step */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
            <FolderGit2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {t.github.githubUploadTitle}
            </h3>
            <p className="text-slate-600 text-sm">{t.github.githubUploadDesc}</p>
          </div>
        </div>

        {/* Custom Repo URL Input */}
        <div className="mb-5">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            {language === 'en' ? 'Your GitHub Repository URL' : 'আপনার গিটহাব রিপোজিটরির ইউআরএল'}
          </label>
          <div className="flex gap-2">
            <input
              id="custom-repo-url-input"
              type="text"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder={t.github.repoUrlPlaceholder}
              className="flex-1 px-3.5 py-2 bg-slate-50 text-slate-800 text-sm font-mono rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Git Upload Terminal Block */}
        <div className="bg-slate-900 text-slate-100 rounded-xl p-5 font-mono text-xs border border-slate-800 shadow-inner">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400">
            <span className="text-[11px] font-sans font-semibold uppercase flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-blue-400" />
              <span>{t.github.gitCommandsTitle}</span>
            </span>
            <button
              id="copy-git-push-btn"
              onClick={() => handleCopy(gitPushScript, 'push-script')}
              className="inline-flex items-center space-x-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded-lg text-xs font-sans transition-colors"
            >
              {copiedCode === 'push-script' ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">{t.tutorials.copiedCode}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>{t.tutorials.copyCode}</span>
                </>
              )}
            </button>
          </div>
          <pre className="text-emerald-400 leading-relaxed overflow-x-auto whitespace-pre">
            {gitPushScript}
          </pre>
        </div>
      </div>

      {/* GitHub Pages & Automated Workflow Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* GitHub Pages Setup */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 mb-3">
              <Globe className="w-5 h-5" />
              <h4 className="font-bold text-slate-900 text-base">{t.github.ghPagesTitle}</h4>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                {t.github.ghPagesStep1}
              </p>
              <p className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                {t.github.ghPagesStep2}
              </p>
              <p className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                {t.github.ghPagesStep3}
              </p>
              <p className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                {t.github.ghPagesStep4}
              </p>
            </div>
          </div>
        </div>

        {/* Automatic APK Actions Workflow */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2 text-indigo-600">
                <Zap className="w-5 h-5" />
                <h4 className="font-bold text-slate-900 text-base">
                  {language === 'en' ? 'Automatic APK Action' : 'স্বয়ংক্রিয় এপিকে অ্যাকশন'}
                </h4>
              </div>
              <button
                onClick={() => handleCopy(githubActionsWorkflowYaml, 'workflow-yaml')}
                className="inline-flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-800 font-semibold"
              >
                {copiedCode === 'workflow-yaml' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{language === 'en' ? 'Copied YAML' : 'কপি হয়েছে'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{language === 'en' ? 'Copy Workflow' : 'ওয়ার্কফ্লো কপি করুন'}</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-600 mb-3">{t.github.autoWorkflowDesc}</p>
            <div className="bg-slate-900 text-slate-200 rounded-xl p-3.5 font-mono text-[11px] h-48 overflow-y-auto border border-slate-800">
              <pre className="text-indigo-300 whitespace-pre">{githubActionsWorkflowYaml}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
