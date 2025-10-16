// Export utilities for CSV and data downloads

export function exportToCSV(data: any[], filename: string) {
  if (!data || data.length === 0) {
    alert("No data to export");
    return;
  }

  // Get headers from first object
  const headers = Object.keys(data[0]);

  // Create CSV content
  const csvContent = [
    // Header row
    headers.join(","),
    // Data rows
    ...data.map((row) =>
      headers
        .map((header) => {
          const value = row[header];
          // Escape quotes and wrap in quotes if contains comma
          const stringValue = String(value ?? "");
          if (stringValue.includes(",") || stringValue.includes('"')) {
            return `"${stringValue.replace(/"/g, '""')}"`;
          }
          return stringValue;
        })
        .join(",")
    ),
  ].join("\n");

  // Create blob and download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}-${new Date().toISOString().split("T")[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportToJSON(data: any, filename: string) {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}-${new Date().toISOString().split("T")[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Format data for CSV export
export function prepareMonitorsForExport(monitors: any[]) {
  return monitors.map((m) => ({
    Name: m.name,
    Status: m.status,
    Network: m.network,
    Address: m.address,
    "Event Type": m.eventType,
    "Last Run": m.lastRun,
    Latency: m.latency,
    Interval: `${m.interval}s`,
  }));
}

export function prepareAuditLogsForExport(logs: any[]) {
  return logs.map((log) => ({
    Timestamp: new Date(log.timestamp).toLocaleString(),
    Contract: log.contract,
    Event: log.event,
    Severity: log.severity,
    Status: log.status,
  }));
}

export function prepareAlertRulesForExport(rules: any[]) {
  return rules.map((rule) => ({
    Name: rule.name,
    Severity: rule.severity,
    "Condition Type": rule.conditionType,
    Threshold: rule.conditionThreshold,
    Enabled: rule.enabled ? "Yes" : "No",
    Channels: Object.entries(rule.deliveryChannels)
      .filter(([_, enabled]) => enabled)
      .map(([channel]) => channel)
      .join(", "),
  }));
}
