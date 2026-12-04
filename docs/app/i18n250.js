/* Languages 25.0: [English, Español, 日本語] for the new lab, quiz and guide titles, paths and commands.
   Lesson bodies, glossary, quiz text, cheat sheets and tool output stay in English by design. */
I18N.rows([
['Systems and Security Labs', 'Laboratorios de sistemas y seguridad', 'システムとセキュリティのラボ'], ['Algorithms and Data Labs', 'Laboratorios de algoritmos y datos', 'アルゴリズムとデータのラボ'],
['Systems and Algorithms: JavaScript', 'Sistemas y algoritmos: JavaScript', 'システムとアルゴリズム: JavaScript'], ['Systems and Algorithms: Python', 'Sistemas y algoritmos: Python', 'システムとアルゴリズム: Python'],
['Foundations, then the Systems and Security Labs (TCP, DNS, caching, cookies, JWT, IPv6, CIDR), the Algorithms and Data Labs (graphs, dynamic programming, parsing) and the engineering concept quizzes.', 'Fundamentos, luego los laboratorios de sistemas y seguridad (TCP, DNS, caché, cookies, JWT, IPv6, CIDR), los de algoritmos y datos (grafos, programación dinámica, análisis sintáctico) y los cuestionarios de conceptos de ingeniería.', '基礎、続いてシステムとセキュリティのラボ (TCP、DNS、キャッシュ、Cookie、JWT、IPv6、CIDR)、アルゴリズムとデータのラボ (グラフ、動的計画法、構文解析)、エンジニアリング概念のクイズ。'],
/* labs */
['TCP connection states', 'Estados de una conexión TCP', 'TCP 接続の状態'], ['Follow DNS aliases (CNAME chain)', 'Seguir alias DNS (cadena CNAME)', 'DNS エイリアスをたどる (CNAME チェーン)'],
['Build a cache key with Vary', 'Construir una clave de caché con Vary', 'Vary を使ったキャッシュキーの作成'], ['Pick a shard with a string hash', 'Elegir un fragmento con un hash de texto', '文字列ハッシュでシャードを選ぶ'],
['Internet checksum (16-bit)', 'Suma de comprobación de Internet (16 bits)', 'インターネットチェックサム (16 ビット)'], ['XOR “encryption” (and why it is weak)', 'Cifrado XOR (y por qué es débil)', 'XOR「暗号」(なぜ弱いのか)'],
['Parse a raw HTTP request', 'Analizar una petición HTTP sin procesar', '生の HTTP リクエストを解析する'], ['Parse a Set-Cookie header', 'Analizar una cabecera Set-Cookie', 'Set-Cookie ヘッダーを解析する'],
['Constant-time string comparison', 'Comparación de cadenas en tiempo constante', '定数時間の文字列比較'], ['Check a password against a policy', 'Comprobar una contraseña con una política', 'パスワードをポリシーで検査する'],
['Read a JWT payload (without trusting it)', 'Leer el contenido de un JWT (sin confiar en él)', 'JWT のペイロードを読む (信頼はしない)'], ['Expand an IPv6 address', 'Expandir una dirección IPv6', 'IPv6 アドレスを展開する'],
['Do two CIDR blocks overlap?', '¿Se solapan dos bloques CIDR?', '2 つの CIDR ブロックは重なる?'], ['Expand a port list', 'Expandir una lista de puertos', 'ポート一覧を展開する'],
['Two numbers that add up', 'Dos números que suman un objetivo', '合計が目標になる 2 つの数'], ['Shortest path in a weighted graph (Dijkstra)', 'Camino más corto en un grafo ponderado (Dijkstra)', '重み付きグラフの最短経路 (ダイクストラ)'],
['Shortest way through a maze', 'El camino más corto por un laberinto', '迷路の最短ルート'], ['Count connected groups (union-find)', 'Contar grupos conectados (union-find)', '連結グループを数える (Union-Find)'],
['Detect a dependency cycle', 'Detectar un ciclo de dependencias', '依存関係の循環を検出する'], ['Fewest coins for an amount', 'Menor número de monedas para una cantidad', '金額に必要な最少のコイン数'],
['Knapsack: best value in a bag', 'Mochila: el mejor valor en una bolsa', 'ナップサック: 袋に入る最大の価値'], ['Edit distance (Levenshtein)', 'Distancia de edición (Levenshtein)', '編集距離 (レーベンシュタイン)'],
['Longest increasing subsequence', 'Subsecuencia creciente más larga', '最長増加部分列'], ['Depth of a binary tree', 'Profundidad de un árbol binario', '二分木の深さ'],
['Calculator with operator precedence', 'Calculadora con precedencia de operadores', '演算子の優先順位つき電卓'], ['Integer to Roman numerals', 'De entero a números romanos', '整数をローマ数字に'],
['Run-length encoding', 'Codificación por longitud de series', 'ランレングス符号化'], ['Walk a matrix in a spiral', 'Recorrer una matriz en espiral', '行列を渦巻き状にたどる'],
['Sieve of Eratosthenes', 'Criba de Eratóstenes', 'エラトステネスの篩'], ['Group anagrams', 'Agrupar anagramas', 'アナグラムをグループ化する'],
['Find free time between meetings', 'Encontrar huecos libres entre reuniones', '会議の合間の空き時間を探す'], ['Greatest common divisor of a list', 'Máximo común divisor de una lista', 'リストの最大公約数'], ['Add two binary numbers', 'Sumar dos números binarios', '2 進数どうしの足し算'],
/* quizzes */
['TCP/IP layers and how a request travels', 'Capas TCP/IP y cómo viaja una petición', 'TCP/IP の階層とリクエストの流れ'], ['DNS in depth: records, caching and troubleshooting', 'DNS a fondo: registros, caché y solución de problemas', 'DNS を深く: レコード、キャッシュ、トラブルシューティング'],
['Debugging a network problem on Linux', 'Depurar un problema de red en Linux', 'Linux でネットワーク問題をデバッグする'], ['HTTP caching in practice', 'Caché HTTP en la práctica', 'HTTP キャッシュの実践'],
['How containers really work', 'Cómo funcionan realmente los contenedores', 'コンテナの本当の仕組み'], ['Troubleshooting Kubernetes pods', 'Solución de problemas de pods de Kubernetes', 'Kubernetes の Pod のトラブルシューティング'],
['CI/CD patterns that scale', 'Patrones de CI/CD que escalan', 'スケールする CI/CD パターン'], ['Logs, metrics and traces working together', 'Registros, métricas y trazas trabajando juntos', 'ログ・メトリクス・トレースの連携'],
['Transactions, isolation and locking', 'Transacciones, aislamiento y bloqueos', 'トランザクション、分離、ロック'], ['Making slow SQL fast', 'Acelerar el SQL lento', '遅い SQL を速くする'],
['Consensus, leader election and CAP', 'Consenso, elección de líder y CAP', 'コンセンサス、リーダー選出、CAP'], ['Evolving an API without breaking clients', 'Evolucionar una API sin romper a los clientes', 'クライアントを壊さずに API を進化させる'],
['Rate limiting and load shedding patterns', 'Patrones de límite de tasa y descarte de carga', 'レート制限と負荷遮断のパターン'], ['Cryptography every developer should know', 'Criptografía que todo desarrollador debe conocer', 'すべての開発者が知るべき暗号の基本'],
['Privacy basics for developers', 'Fundamentos de privacidad para desarrolladores', '開発者のためのプライバシー入門'], ['Web accessibility essentials', 'Fundamentos de accesibilidad web', 'ウェブアクセシビリティの基本'],
['Concurrency: threads, async and shared state', 'Concurrencia: hilos, asincronía y estado compartido', '並行処理: スレッド、非同期、共有状態'], ['Memory: stack, heap and garbage collection', 'Memoria: pila, montón y recolección de basura', 'メモリ: スタック、ヒープ、ガベージコレクション'],
['JSON, YAML, CSV, Protobuf and friends', 'JSON, YAML, CSV, Protobuf y compañía', 'JSON、YAML、CSV、Protobuf など'], ['Unicode, UTF-8 and text bugs', 'Unicode, UTF-8 y errores de texto', 'Unicode、UTF-8 と文字のバグ'],
['Dates, time zones and the bugs they cause', 'Fechas, zonas horarias y los errores que causan', '日付、タイムゾーンとそれが招くバグ'], ['Machine learning concepts for developers', 'Conceptos de aprendizaje automático para desarrolladores', '開発者のための機械学習の概念'],
['Building with large language models safely', 'Crear con modelos de lenguaje de forma segura', '大規模言語モデルを安全に使う'], ['Code review and clean code habits', 'Revisión de código y hábitos de código limpio', 'コードレビューとクリーンコードの習慣'],
['Refactoring safely and managing technical debt', 'Refactorizar con seguridad y gestionar la deuda técnica', '安全なリファクタリングと技術的負債の管理'],
/* guides */
['Debugging the network: DNS, TCP, TLS and HTTP in order', 'Depurar la red: DNS, TCP, TLS y HTTP en orden', 'ネットワークのデバッグ: DNS、TCP、TLS、HTTP の順に'], ['HTTP caching and CDNs: what to cache and how to update it', 'Caché HTTP y CDN: qué guardar y cómo actualizarlo', 'HTTP キャッシュと CDN: 何をキャッシュし、どう更新するか'],
['A database performance routine', 'Una rutina de rendimiento de bases de datos', 'データベース性能改善の手順'], ['Secure defaults checklist for a new web service', 'Lista de ajustes seguros para un servicio web nuevo', '新しいウェブサービスの安全な初期設定チェックリスト'],
['Finding and fixing race conditions', 'Encontrar y corregir condiciones de carrera', '競合状態の見つけ方と直し方'], ['Using language models safely in an app', 'Usar modelos de lenguaje de forma segura en una app', 'アプリで言語モデルを安全に使う'],
['Writing a useful runbook and handover', 'Escribir un runbook y un traspaso útiles', '役に立つ運用手順書と引き継ぎの書き方'], ['Capstone project ideas (with how to know you are done)', 'Ideas de proyecto final (y cómo saber que terminaste)', '集大成プロジェクトの案 (完成の目安つき)'],
/* commands */
['Dev: Repository health check (public GitHub repo)', 'Dev: Revisión de salud del repositorio (GitHub público)', 'Dev: リポジトリの健全性チェック (公開 GitHub)'], ['Dev: Release tracker (latest versions of public repos)', 'Dev: Seguimiento de versiones (últimas versiones de repos públicos)', 'Dev: リリーストラッカー (公開リポジトリの最新版)'],
['Dev: Share a snippet as a public Gist link (opens GitHub)', 'Dev: Compartir un fragmento como Gist público (abre GitHub)', 'Dev: スニペットを公開 Gist として共有 (GitHub を開く)'],
['🩺 Repository health check', '🩺 Salud del repositorio', '🩺 リポジトリの健全性チェック'], ['🚀 Release tracker', '🚀 Seguimiento de versiones', '🚀 リリーストラッカー'], ['🔗 Share a snippet', '🔗 Compartir un fragmento', '🔗 スニペットを共有']
]);
for (const l of ['es', 'ja']) I18N.pat(l, [
  [/^Systems and Security Labs · (JavaScript|Python)$/, (p, lang) => (l === 'es' ? 'Laboratorios de sistemas y seguridad' : 'システムとセキュリティのラボ') + ' · ' + lang],
  [/^Algorithms and Data Labs · (JavaScript|Python)$/, (p, lang) => (l === 'es' ? 'Laboratorios de algoritmos y datos' : 'アルゴリズムとデータのラボ') + ' · ' + lang]
]);
