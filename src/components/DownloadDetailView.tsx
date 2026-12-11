import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  HardDrive,
  Laptop,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import type { DownloadItem } from '../data/catalog';
import { MediaCover } from './MediaCover';
import { DownloadCard } from './UniformCards';

interface DownloadDetailViewProps {
  item: DownloadItem;
  relatedDownloads: DownloadItem[];
  onBack: () => void;
  onSelectDownload: (item: DownloadItem) => void;
}

export const DownloadDetailView: React.FC<DownloadDetailViewProps> = ({
  item,
  relatedDownloads,
  onBack,
  onSelectDownload,
}) => {
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');
  const [progress, setProgress] = useState(0);
  const [copiedHash, setCopiedHash] = useState(false);

  useEffect(() => {
    setDownloadState('idle');
    setProgress(0);
    setCopiedHash(false);
  }, [item.id]);

  const handleTriggerDownload = () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');
    setProgress(15);

    const step1 = window.setTimeout(() => setProgress(58), 260);
    const step2 = window.setTimeout(() => setProgress(92), 540);
    const step3 = window.setTimeout(() => {
      setProgress(100);
      setDownloadState('done');

      const manifest = [
        `KS Tech Digital Store — Official Download Manifest`,
        `==================================================`,
        `Package: ${item.title}`,
        `Category: ${item.category}`,
        `Version: ${item.version}`,
        `OS Support: ${item.osSupport}`,
        `Package Size: ${item.fileSize}`,
        `Release Date: ${item.releaseDate}`,
        `SHA-256 Checksum: ${item.sha256}`,
        ``,
        `Installation Steps:`,
        ...item.installSteps.map((s, idx) => `${idx + 1}. ${s}`),
        ``,
        `Need activation assistance? Contact KS Tech Digital Store Support.`,
      ].join('\n');

      const blob = new Blob([manifest], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `KSTech-${item.slug}-Setup.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 820);

    return () => {
      window.clearTimeout(step1);
      window.clearTimeout(step2);
      window.clearTimeout(step3);
    };
  };

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(item.sha256);
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 1800);
    } catch {
      setCopiedHash(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 pt-6 pb-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 font-semibold text-indigo-700 hover:text-sky-600 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Download Center
        </button>
        <span aria-hidden="true">/</span>
        <span>{item.category}</span>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 font-medium truncate">{item.title}</span>
      </div>

      {/* 2-Column Download Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
        {/* Left Visual Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-3xl bg-white border border-slate-200/85 overflow-hidden shadow-[0_18px_46px_-22px_rgba(79,70,229,0.25)]">
            <div className="aspect-[4/3] w-full">
              <MediaCover visual={item.visual} alt={item.title} size="detail" />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <Laptop className="w-4 h-4 text-sky-600 shrink-0" />
              <div>
                <div className="text-slate-400">Platform</div>
                <div className="font-semibold text-slate-900">{item.osSupport}</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <HardDrive className="w-4 h-4 text-purple-600 shrink-0" />
              <div>
                <div className="text-slate-400">Size</div>
                <div className="font-mono font-semibold text-slate-900">{item.fileSize}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Download Details & Action */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl bg-white border border-slate-200/85 p-5 sm:p-8 shadow-[0_14px_40px_-24px_rgba(14,165,233,0.2)]">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span className="text-indigo-700 font-semibold">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{item.version}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {item.releaseDate}</span>
            </div>

            <h1 className="mt-2.5 font-display headline-balance text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {item.title}
            </h1>

            {item.descriptionParagraphs && item.descriptionParagraphs.length > 0 ? (
              <div className="mt-4 space-y-3 text-sm sm:text-[15px] text-slate-700 leading-[1.85] text-justify">
                {item.descriptionParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {item.summary}
              </p>
            )}

            {/* Primary 3D Download Button + Optional External Link / Progress */}
            <div className="mt-6 space-y-3">
              {item.downloadUrl ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={item.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-neon-3d inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-4 h-4" strokeWidth={2.2} />
                      {item.fileSize && item.fileSize !== 'Official Download'
                        ? `Download Now · ${item.fileSize}`
                        : 'Download Now'}
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.2} />
                    </a>

                    {item.videoUrl && (
                      <a
                        href={item.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-neon-outline inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
                      >
                        <PlayCircle className="w-4 h-4 text-rose-600" />
                        Watch Install Video
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-600 pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">
                      Official Link:{' '}
                      <a
                        href={item.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-indigo-700 hover:text-sky-600 underline underline-offset-2"
                      >
                        {item.downloadUrl}
                      </a>
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleTriggerDownload}
                      className="btn-neon-3d inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer"
                    >
                      {downloadState === 'done' ? (
                        <>
                          <Check className="w-4 h-4" strokeWidth={2.4} />
                          Downloaded Setup Pack
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" strokeWidth={2.2} />
                          {downloadState === 'downloading'
                            ? `Preparing Package (${progress}%)`
                            : `Download Now · ${item.fileSize}`}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyHash}
                      className="btn-neon-outline inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      {copiedHash ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          SHA-256 Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy SHA-256
                        </>
                      )}
                    </button>
                  </div>

                  {downloadState !== 'idle' && (
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate font-mono text-[11px]">
                      SHA-256: {item.sha256.slice(0, 32)}...
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Embedded Tutorial Video Section (if provided) */}
          {item.videoEmbedUrl && (
            <div className="rounded-3xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-[0_14px_40px_-24px_rgba(79,70,229,0.18)]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 text-rose-600" />
                  ထည့်သွင်းနည်း Video (Installation Tutorial)
                </h2>
                {item.videoUrl && (
                  <a
                    href={item.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-sky-600 transition-colors"
                  >
                    YouTube တွင် ကြည့်ရန်
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
                <iframe
                  src={item.videoEmbedUrl}
                  title={`${item.title} Tutorial Video`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* Requirements, Changelog & Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-white border border-slate-200/80 p-5">
              <h2 className="font-display text-base font-bold text-slate-900 mb-3">
                What&apos;s Included &amp; Updates
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {item.changelog.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 p-5">
              <h2 className="font-display text-base font-bold text-slate-900 mb-3">
                System Requirements
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {item.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-slate-900 mb-3.5">
              Installation Guide
            </h2>
            <ol className="space-y-3">
              {item.installSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-6 h-6 rounded-lg bg-sky-50 text-sky-700 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Related Downloads — Uniform 5 / 3 / 2 Grid */}
      <section className="mt-14 pt-10 border-t border-slate-200/75">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-6">
          More Official Downloads
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {relatedDownloads.slice(0, 5).map((dl) => (
            <DownloadCard key={dl.id} item={dl} onSelect={onSelectDownload} />
          ))}
        </div>
      </section>
    </div>
  );
};
