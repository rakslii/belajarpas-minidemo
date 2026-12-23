export type EventName='PageView'|'ViewContent'|'QuizStart'|'Lead'|'QuizComplete';
export function track(event:EventName){if(typeof window==='undefined')return;const p=new URLSearchParams(window.location.search);console.log('[Simulasi Meta Pixel]',event,{utm_source:p.get('utm_source'),utm_medium:p.get('utm_medium'),utm_campaign:p.get('utm_campaign')});}
