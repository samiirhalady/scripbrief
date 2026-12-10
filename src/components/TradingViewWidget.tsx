import { useEffect, useRef } from 'react';

interface TradingViewWidgetProps {
  symbol: string;
}

export function TradingViewWidget({ symbol }: TradingViewWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: symbol || 'NSE:RELIANCE',
      interval: 'D',
      timezone: 'Asia/Kolkata',
      theme: 'light',
      style: '1',
      locale: 'en',
      allow_symbol_change: true,
      calendar: false,
      studies: ['STD;RSI', 'MASimple@tv-basicstudies'],
      support_host: 'https://www.tradingview.com',
    });

    container.appendChild(script);
  }, [symbol]);

  return (
    <div className="h-[440px] w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div ref={containerRef} className="tradingview-widget-container h-full w-full" />
    </div>
  );
}
