'use client';

import { useEffect, useState } from 'react';
import { Bug, CheckCircle2, RotateCcw, Trash2 } from 'lucide-react';
import { theme } from '@/lib/theme';

interface BugReport {
  id: string;
  title: string;
  category: string;
  description: string;
  status: string;
  userName?: string | null;
  platform?: string | null;
  appVersion?: string | null;
  createdAt: string;
}

export function BugReportsPanel() {
  const [reports, setReports] = useState<BugReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'open' | 'resolved'>('all');

  const loadReports = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/bug-reports');
      const data = await res.json();
      setReports(Array.isArray(data.reports) ? data.reports : []);
    } catch {
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadReports();
  }, []);

  const toggleStatus = async (report: BugReport) => {
    const nextStatus = report.status === 'resolved' ? 'open' : 'resolved';
    await fetch(`/api/admin/bug-reports/${report.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    setReports((prev) =>
      prev.map((r) => (r.id === report.id ? { ...r, status: nextStatus } : r))
    );
  };

  const deleteReport = async (id: string) => {
    await fetch(`/api/admin/bug-reports/${id}`, { method: 'DELETE' });
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const visibleReports = reports.filter((r) =>
    filter === 'all' ? true : r.status === filter
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Bug size={20} color={theme.colors.accent} />
          <h2 style={{ margin: 0, fontSize: 18, color: theme.colors.textPrimary }}>
            Bug Reports ({visibleReports.length})
          </h2>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {(['all', 'open', 'resolved'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: '6px 12px',
                borderRadius: 8,
                border: `1px solid ${filter === tab ? theme.colors.accent : theme.colors.border}`,
                background: filter === tab ? theme.colors.accent : 'transparent',
                color: filter === tab ? '#101319' : theme.colors.textSecondary,
                fontWeight: 600,
                fontSize: 12,
                cursor: 'pointer',
                textTransform: 'capitalize',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ padding: 24, color: theme.colors.textSecondary }}>Loading bug reports...</div>
      ) : visibleReports.length === 0 ? (
        <div
          style={{
            padding: 32,
            borderRadius: 12,
            border: `1px solid ${theme.colors.border}`,
            background: theme.colors.surface,
            color: theme.colors.textSecondary,
            textAlign: 'center',
          }}
        >
          No {filter === 'all' ? '' : filter} bug reports found.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {visibleReports.map((report) => {
            const isResolved = report.status === 'resolved';
            return (
              <div
                key={report.id}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  border: `1px solid ${theme.colors.border}`,
                  background: theme.colors.surface,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 700, fontSize: 15, color: theme.colors.textPrimary }}>
                        {report.title}
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          padding: '2px 8px',
                          borderRadius: 999,
                          background: theme.colors.surfaceElevated,
                          color: theme.colors.textSecondary,
                          border: `1px solid ${theme.colors.border}`,
                        }}
                      >
                        {report.category}
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          padding: '2px 8px',
                          borderRadius: 999,
                          background: isResolved ? 'rgba(34,197,94,0.15)' : 'rgba(229,169,60,0.15)',
                          color: isResolved ? '#22c55e' : theme.colors.accent,
                        }}
                      >
                        {isResolved ? 'Resolved' : 'Open'}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: theme.colors.textSecondary, marginTop: 4 }}>
                      {report.userName || 'Anonymous'} • {report.platform || 'unknown'} • v{report.appVersion || '?'} •{' '}
                      {new Date(report.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={() => void toggleStatus(report)}
                      title={isResolved ? 'Reopen' : 'Mark Resolved'}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '6px 10px',
                        borderRadius: 8,
                        border: `1px solid ${theme.colors.border}`,
                        background: 'transparent',
                        color: theme.colors.textPrimary,
                        fontSize: 12,
                        cursor: 'pointer',
                      }}
                    >
                      {isResolved ? <RotateCcw size={14} /> : <CheckCircle2 size={14} />}
                      {isResolved ? 'Reopen' : 'Resolve'}
                    </button>
                    <button
                      onClick={() => void deleteReport(report.id)}
                      title="Delete report"
                      style={{
                        padding: '6px 8px',
                        borderRadius: 8,
                        border: `1px solid ${theme.colors.border}`,
                        background: 'transparent',
                        color: '#ef4444',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13, color: theme.colors.textSecondary, whiteSpace: 'pre-wrap' }}>
                  {report.description}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

