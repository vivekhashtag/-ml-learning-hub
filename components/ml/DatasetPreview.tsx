'use client';

interface Column {
  key: string;
  label: string;
  type: 'numerical' | 'categorical' | 'datetime';
}

interface DatasetPreviewProps {
  data: any[];
  columns: Column[];
  caption?: string;
  maxRows?: number;
  showStats?: boolean;
}

export default function DatasetPreview({
  data,
  columns,
  caption,
  maxRows = 5,
  showStats = false
}: DatasetPreviewProps) {
  const displayData = data.slice(0, maxRows);

  const getColumnStats = (columnKey: string, type: string) => {
    if (type !== 'numerical') return null;

    const values = data.map(row => parseFloat(row[columnKey])).filter(v => !isNaN(v));
    const min = Math.min(...values);
    const max = Math.max(...values);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;

    return { min, max, mean };
  };

  const typeIcons = {
    numerical: '🔢',
    categorical: '🏷️',
    datetime: '📅'
  };

  const typeColors = {
    numerical: 'text-blue-600',
    categorical: 'text-green-600',
    datetime: 'text-purple-600'
  };

  return (
    <div className="my-8 rounded-xl overflow-hidden shadow-lg border-2 border-gray-300">
      {/* Caption */}
      {caption && (
        <div className="bg-linear-to-r from-purple-600 to-pink-600 px-6 py-4">
          <h4 className="text-white font-bold text-xl">{caption}</h4>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800 text-white">
            <tr>
              {columns.map((col, index) => (
                <th key={index} className="px-6 py-4 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{typeIcons[col.type]}</span>
                    <div>
                      <div className="font-bold">{col.label}</div>
                      <div className={`text-xs font-normal ${typeColors[col.type]}`}>
                        {col.type}
                      </div>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {displayData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                  rowIndex % 2 === 0 ? 'bg-gray-50/50' : ''
                }`}
              >
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 text-gray-800 font-mono text-sm">
                    {row[col.key] !== null && row[col.key] !== undefined
                      ? col.type === 'numerical'
                        ? parseFloat(row[col.key]).toFixed(2)
                        : String(row[col.key])
                      : '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>

          {/* Stats Footer */}
          {showStats && (
            <tfoot className="bg-blue-50 border-t-2 border-blue-300">
              <tr>
                {columns.map((col, index) => {
                  const stats = getColumnStats(col.key, col.type);

                  return (
                    <td key={index} className="px-6 py-4">
                      {stats ? (
                        <div className="text-xs space-y-1">
                          <div><span className="font-bold">Min:</span> {stats.min.toFixed(2)}</div>
                          <div><span className="font-bold">Max:</span> {stats.max.toFixed(2)}</div>
                          <div><span className="font-bold">Mean:</span> {stats.mean.toFixed(2)}</div>
                        </div>
                      ) : (
                        <div className="text-xs text-gray-400">—</div>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Row Count */}
      <div className="bg-gray-100 px-6 py-3 text-sm text-gray-600">
        Showing {displayData.length} of {data.length} rows
      </div>
    </div>
  );
}
