# Plan de producción de audio · Chiloé mágico (9 paradas)

**Versión:** 1.0 · 11 de diciembre de 2026
**Responsable editorial:** Equipo Tourmaps
**Alcance:** producir, integrar y publicar el audio de las 9 paradas de `tour-chiloe-magico`, incluidas las 3 originales.
**Canales:** sitio estático (Cloudflare Pages) + guía espejo en izi.travel.
**Idioma:** español de Chile. Inglés queda fuera de esta versión.

---

## 1. Resultado esperado

Seis archivos MP3 narrados a dos voces, con transcripción sincronizada, integrados al sitio y publicados en izi.travel. Cada parada dura entre 80 y 95 segundos y cumple los criterios de la sección 3.

| # | Parada | id | Ruta | Voces |
|---|---|---|---|---|
| 1 | Palafitos de Gamboa | `stop-chiloe-1` | Castro y Nercón | V1 + V2 |
| 2 | Iglesia de San Francisco | `stop-chiloe-2` | Castro y Nercón | V1 + V2 |
| 3 | Mercado Municipal de Castro | `stop-chiloe-mercado-castro` | Castro y Nercón | V1 + V2 |
| 4 | Curanto al hoyo en Nercón | `stop-chiloe-curanto-nercon` | Castro y Nercón | V1 + V2 |
| 5 | Iglesia de Dalcahue y su feria | `stop-chiloe-3` | Dalcahue y Quinchao | V1 + V2 |
| 6 | Cocinerías de Dalcahue | `stop-chiloe-cocinerias-dalcahue` | Dalcahue y Quinchao | V1 + V2 |
| 7 | Achao y la mesa quinchana | `stop-chiloe-achao-mesa` | Dalcahue y Quinchao | V1 + V2 |
| 8 | Puqueldón y la papa nativa | `stop-chiloe-papa-nativa` | Lemuy y Chonchi | V1 + V2 |
| 9 | Chonchi, manzana y murta | `stop-chiloe-chonchi-sabores` | Lemuy y Chonchi | V1 + V2 |

**Fuera de alcance:** música original, paisaje sonoro, versiones en otros idiomas, locución profesional contratada (el plan incluye la opción, no la contrata).

**Estado del audio (11 dic 2026):** las 9 paradas están cargadas y funcionando con dos voces neuronales chilenas (`es-CL-CatalinaNeural` y `es-CL-LorenzoNeural`). Duraciones entre 75 y 91 s, todas a −16,3 LUFS y pico ≤ −1,7 dBTP. Las 3 paradas originales reemplazaron sus MP3 de 8–9 s y sus transcripciones truncadas por guiones completos. **No debe publicarse en izi.travel:** su documentación desaconseja las guías narradas por robot, así que esta versión se reemplaza por voz humana antes de la fase 5. En el sitio se muestra con la etiqueta “Voz IA” que ya usa la plataforma.

---

## 2. Supuestos

- El sitio se publica en **modo estático**. `src/App.tsx` deriva la URL del audio solo cuando la parada existe en `staticNarration.json` y su `audio.url` está vacío.
- Las 9 paradas ya tienen `audio.transcript` y `audio.durationSeconds` definitivos. Cualquier cambio de audio obliga a actualizar la transcripción para que correspondan, como exige `AGENTS.md`.
- No se agrega ninguna entrada a `staticNarration.json` antes de que el MP3 exista: si se agrega sin archivo, el reproductor apunta a un 404.
- Los guiones de la carpeta `guiones/` son la fuente de verdad. Cualquier cambio de texto se hace ahí y luego se copia al código.

---

## 3. Criterios de aceptación

| Criterio | Umbral | Cómo se verifica |
|---|---|---|
| Duración | 75–95 s por parada | `node scripts/audio-duraciones.mjs` |
| Loudness integrado | −16 LUFS ±1 | Medición en Audacity (Loudness Normalization) |
| Pico real | ≤ −1,0 dBTP | Limitador de Audacity |
| Ruido de fondo | ≤ −60 dBFS entre frases | Inspección visual del espectro |
| Formato | MP3 mono, 44,1 kHz, 192 kbps CBR | Exportación y `stat` |
| Peso | ≤ 5 MB (límite izi: 50 MB) | Script |
| Transcripción | Idéntica al audio, sin marcas de voz | Comparación palabra por palabra |
| Nombres | `public/audio/narraciones/{stopId}.mp3` | Script |
| Pronunciación | 0 errores en la lista de la sección 7 | Escucha de control |
| Integración | Build y verificación en verde | `node .opencode-verificar.cjs` |

---

## 4. Equipo y roles

| Rol | Persona | Responsabilidad |
|---|---|---|
| Dirección editorial | Equipo Tourmaps | Congela guiones, aprueba tono y datos |
| Voz 1 (narradora) | Por asignar | Relato principal, 9 paradas |
| Voz 2 (testimonio) | Por asignar | Frases breves de cocinera/pescador |
| Grabación | Por asignar | Sala, micrófono, tomas y slate |
| Edición y master | Por asignar | Cadena de la sección 6 y export |
| QA | Una persona distinta de quien editó | Checklist de la sección 8 |
| Publicación | Equipo Tourmaps | Sitio + izi.travel |

Una sola persona puede cubrir varios roles, excepto QA: quien editó no aprueba su propio audio.

---

## 5. Cronograma (5 días hábiles)

| Fecha | Hito | Entregable |
|---|---|---|
| Vie 11 dic | Aprobación del plan | Este documento firmado |
| Lun 14 dic | Prueba de voz y sala; ajuste final de guiones | 2 tomas de prueba + guiones congelados |
| Mar 15 dic | Grabación V1 (9 paradas) + room tone | WAV crudos con slate |
| Mié 16 dic | Grabación V2 + edición y master | 9 MP3 masterizados |
| Jue 17 dic | QA e integración al sitio | Build en verde + escucha en dispositivo |
| Vie 18 dic | Publicación en izi.travel y acta | Guía publicada + registro cerrado |
| Lun 21 dic | Reserva por clima o enfermedad | — |

Dependencia crítica: la grabación de V2 necesita los inserts definidos en los guiones. Si V2 no está disponible, se publica solo V1 y se registra la deuda.

---

## 6. Fase 1 · Grabación

### 6.1 Equipo mínimo

- Micrófono de condensador cardioide USB o XLR + interfaz.
- Pop filter y atril.
- Audífonos cerrados para monitoreo.
- Notebook con Audacity 3.x.
- Sala pequeña con textiles, sin ventanas a la calle, sin ventilador ni refrigerador.
- Celular en modo avión.

### 6.2 Ajustes de sesión

| Parámetro | Valor |
|---|---|
| Frecuencia | 48 kHz |
| Profundidad | 24 bits |
| Canales | Mono |
| Distancia | 20–30 cm, fuera de eje, con pop filter |
| Ganancia | Picos de prueba entre −18 y −12 dB |
| Room tone | 30 s al inicio y 15 s al final de cada sesión |
| Slate | “Parada 3, toma 2” antes de cada toma |

### 6.3 Orden de sesión

1. **Prueba de voz (20 min):** leer la parada 1 completa. Ajustar distancia, tono y velocidad. Velocidad objetivo: 145–155 palabras por minuto.
2. **V1, bloque Castro (50 min):** paradas 1 a 4.
3. **V1, bloque canales (40 min):** paradas 5 a 7.
4. **V1, bloque sur (40 min):** paradas 8 y 9.
5. **V2, inserts (45 min):** todas las frases cortas, agrupadas, sin actuar.
6. **Respaldo inmediato:** copiar los WAV a una segunda unidad antes de editar.

### 6.4 Regla de tomas

- Mínimo dos tomas completas por parada; se elige en edición.
- Si hay un error, no se detiene la lectura: se repite la frase completa y se marca con una palmada suave.
- Nunca se corrige con edición un error de pronunciación: se regraba la frase.

---

## 7. Fase 2 · Edición y master

Cadena exacta en Audacity 3.x, en este orden:

1. **Importar** el WAV de 48 kHz / 24 bits.
2. **Filtro paso alto:** 80 Hz, 12 dB/octava. Quita retumbe y viento.
3. **Noise Reduction:** perfil tomado de 1 s de room tone; Reducción 12 dB, Sensibilidad 6, Suavizado 3. Si el resultado suena metálico, bajar a 8 dB.
4. **Truncate Silence:** umbral −40 dB, duración 0,5 s, truncar a 0,2 s. Solo para pausas largas; no cortar respiraciones.
5. **Empalmes:** unir tomas con crossfade de 30–60 ms y room tone en las pausas. Nunca silencio absoluto entre frases.
6. **Loudness Normalization:** −16 LUFS, sin normalizar canales por separado.
7. **Limiter:** límite −1,5 dB, sin make-up gain.
8. **Exportar:** MP3, 192 kbps CBR, mono, 44,1 kHz, metadatos con título de la parada.

### Pronunciación de control

| Término | Guía |
|---|---|
| curanto | cu-RAN-to |
| milcao | mil-CA-o |
| chapalele | cha-pa-LE-le |
| luche | LU-che |
| murta | MUR-ta |
| Puqueldón | pu-quel-DÓN |
| Nercón | ner-CÓN |
| Quinchao | quin-CHAO |
| Dalcahue | dal-CA-hue |
| Achao | a-CHAO |
| Chonchi | CHON-chi |
| al hoyo | a-LO-yo (no “jollo”) |
| picoroco | pi-co-RO-co |
| cholga | CHOL-ga |
| pangue | PAN-gue |
| nalca | NAL-ca |
| dornajo | dor-NA-jo |
| minga | MIN-ga |
| reite | REI-te |
| yoco | YO-co |

### Nombres canónicos

```
public/audio/narraciones/stop-chiloe-mercado-castro.mp3
public/audio/narraciones/stop-chiloe-curanto-nercon.mp3
public/audio/narraciones/stop-chiloe-cocinerias-dalcahue.mp3
public/audio/narraciones/stop-chiloe-achao-mesa.mp3
public/audio/narraciones/stop-chiloe-papa-nativa.mp3
public/audio/narraciones/stop-chiloe-chonchi-sabores.mp3
```

### Generación reproducible con TTS (solo evaluación)

Los 9 audios actuales se generaron con:

```powershell
pip install edge-tts imageio-ffmpeg
python scripts/generar-audio-chiloe.py
```

El script lee la sección “Guion de grabación” de cada archivo en `docs/audio-chiloe/guiones/`, asigna Catalina a V1 y Lorenzo a V2, inserta 0,55 s entre bloques y masteriza a −16 LUFS / −1,5 dBTP. Sirve para evaluar y para mantener el sitio completo mientras se graba la versión humana. No usar para publicar en izi.travel.

---

## 8. Fase 3 · QA

Escuchar cada parada en tres condiciones: audífonos, parlante de celular y exterior con viento. Aprobar solo si pasan las nueve pruebas:

- [ ] La duración está entre 80 y 95 s.
- [ ] El volumen se siente parejo entre las seis paradas.
- [ ] No hay clics, respiraciones marcadas ni ruido de sala audible.
- [ ] Los nombres propios se pronuncian según la tabla.
- [ ] La transcripción coincide palabra por palabra con el audio.
- [ ] No se promete un plato, horario o precio que no exista.
- [ ] Las líneas de V2 no se atribuyen a una persona real identificable.
- [ ] El MP3 abre en el reproductor del sitio y en la app de izi.
- [ ] El archivo pesa menos de 5 MB y su nombre es exacto.

Registrar el resultado en `registro-grabacion.csv` antes de integrar.

---

## 9. Fase 4 · Integración al sitio

Ejecutar desde la raíz del repositorio:

```powershell
cd C:\Users\juanc\Documents\Codex\2026-12-11\a-l\work\opencode-sitio

# 1. Auditar: confirma que existen los 9 MP3 y que su duración es coherente
node scripts/audio-duraciones.mjs

# 2. Escribir las duraciones medidas en src/data/staticNarration.json
node scripts/audio-duraciones.mjs --write

# 3. Verificar el sitio completo
node .opencode-verificar.cjs
```

Luego, en `src/data/sampleTours.ts`, por cada parada:

1. Reemplazar `audio.transcript` por la transcripción publicable del guion (sin marcas V1/V2).
2. Actualizar `audio.durationSeconds` con la duración medida.
3. Mantener `audio.type: 'ai_generated'` si la voz es sintética; usar `'recorded'` si es humana.
4. No agregar `audio.url`: el modo estático la deriva desde el id.

Comprobar en el navegador:

```powershell
cd dist
python -m http.server 4199 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:4199/tour/tour-chiloe-magico`, entrar a cada parada y confirmar que el reproductor muestra la duración correcta y no cae al TTS del dispositivo. Cerrar el servidor al terminar.

**Orden obligatorio:** subir MP3 → `--write` → editar transcripciones → build. Si se invierte, el sitio publica un 404.

---

## 10. Fase 5 · Publicación en izi.travel

1. **Perfil de content provider:** nombre “Equipo Tourmaps”, logo, web, bio y correo de contacto.
2. **Crear el tour:** idioma español, título y descripción equivalentes a los del sitio, imagen de portada 16:9.
3. **Crear las 9 atracciones:** coordenadas, texto de pantalla, audio MP3 y una imagen con crédito.
4. **Dibujar la ruta** por camino vehicular/peatonal, no en línea recta sobre el agua.
5. **Zonas de activación:** 40–60 m en mercados y plazas; 80 m en Nercón y Puqueldón.
6. **Historias de navegación (opcional, recomendado):** Castro→Nercón, Dalcahue→Achao y Puqueldón→Chonchi, con indicación de la lancha y el horario.
7. **Probar en la app** (iPhone y Android) en modo restringido: audio, mapa, activación por zona y descarga offline.
8. **Publicar** y enlazar la guía desde la parada correspondiente del sitio.
9. **No usar el TTS del CMS para la versión pública.** Sirve para medir duraciones y hacer demos, no para publicar.

---

## 11. Derechos y créditos

- **Voz:** firmar cesión de derechos de voz e imagen por escrito: uso mundial, digital y offline, por 3 años renovables. Sin cesión no se publica.
- **Música y ambiente:** si se agrega, debe tener licencia que cubra uso comercial y descarga offline. Se recomienda no usarla en esta versión.
- **Imágenes:** mantener los créditos ya cargados en cada parada (Wikimedia Commons y fotos locales).
- **Testimonios:** las líneas de V2 son texto compuesto a partir de prácticas documentadas. No se presentan como cita textual ni se atribuyen a una persona con nombre.

---

## 12. Riesgos

| Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|
| Ruido de calle o sala | Media | Alto | Grabar de noche o en sala interior; usar room tone y Noise Reduction conservador |
| Pronunciación local incorrecta | Media | Alto | Lectura previa con hablante chilote; regrabar la frase, no editarla |
| Voz 2 no disponible | Media | Medio | Publicar solo V1; dejar los inserts como deuda registrada |
| MP3 subido sin actualizar JSON | Baja | Alto | Orden obligatorio de la sección 9 y script de auditoría |
| Transcripción desincronizada | Media | Alto | QA palabra por palabra antes del build |
| Derechos de voz sin firma | Baja | Alto | Bloqueo de publicación hasta tener el documento |
| Cruce a Achao con horario distinto | Media | Bajo | Verificar frecuencia y última lancha antes de grabar el dato |

---

## 13. Esfuerzo estimado

| Tarea | Horas |
|---|---|
| Ajuste de guiones | 4 |
| Prueba de voz y grabación | 3 |
| Edición y master de 9 paradas | 9 |
| QA | 3 |
| Integración y build | 1,5 |
| Publicación en izi.travel | 2 |
| Gestión y respaldos | 1,5 |
| **Total** | **21** |

**Costos:** si se hace con voz interna, el costo es 0 en honorarios y solo requiere micrófono y sala. Si se contrata locución, cotizar por parada grabada y masterizada, más una sesión de V2. Pedir en la cotización: dos voces, 9 archivos, masterización a −16 LUFS, cesión de derechos incluida y una ronda de correcciones.

---

## 14. Definition of Done

- [ ] 9 MP3 en `public/audio/narraciones/` con los nombres canónicos.
- [ ] `node scripts/audio-duraciones.mjs` sin faltantes ni desfases.
- [ ] `staticNarration.json` actualizado con las 9 entradas.
- [ ] Transcripciones de `sampleTours.ts` reemplazadas y sincronizadas.
- [ ] `node .opencode-verificar.cjs` en verde.
- [ ] Escucha en dispositivo real sin errores ni caída al TTS.
- [ ] Guía publicada en izi.travel y probada en la app.
- [ ] `registro-grabacion.csv` completo y cesiones de voz archivadas.
