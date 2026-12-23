// Sala en vivo entre varios celulares. Sólo mensajes: no se guarda nada en ninguna base de datos.
import { RealtimeClient } from '@supabase/realtime-js';
const URL = 'wss://npznphicfubuwexsbivt.supabase.co/realtime/v1', LLAVE = 'sb_publishable_V864ijg1EeaAMc0lIYBlTw_3i2aPYtB';
export const LETRAS = 'ABCDEFGHJKMNPQRTUVWXYZ2346789';
export const codigo = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), n => LETRAS[n % LETRAS.length]).join('');
export function entrar(sala, alLlegar, alEstado) {
  const c = new RealtimeClient(URL, { params: { apikey: LLAVE }, heartbeatIntervalMs: 15000 });
  let ok = false, vivo = true, ch = null, rein = 0;
  const abre = () => {
    if (!vivo) return; const mio = ch = c.channel('hoyo19b-' + sala, { config: { broadcast: { self: false, ack: false } } });
    mio.on('broadcast', { event: 'm' }, ({ payload }) => { if (payload && typeof payload === 'object') alLlegar(payload); });
    mio.subscribe(s => { if (mio !== ch || !vivo) return; ok = s === 'SUBSCRIBED'; alEstado(ok); if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT' || s === 'CLOSED') { clearTimeout(rein); rein = setTimeout(() => { if (mio === ch && !ok && vivo) { ch = null; c.removeChannel(mio).catch(() => {}); abre(); } }, 2500); } });
  }; abre();
  const ver = () => { if (!document.hidden && vivo && !c.isConnected()) c.connect(); };
  document.addEventListener('visibilitychange', ver); addEventListener('online', ver);
  return { manda: m => { if (ok && ch) ch.send({ type: 'broadcast', event: 'm', payload: m }); }, get ok() { return ok; }, salir() { vivo = false; document.removeEventListener('visibilitychange', ver); removeEventListener('online', ver); clearTimeout(rein); c.disconnect(); } };
}
