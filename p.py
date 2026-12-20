import json
import shutil
import sys
from pathlib import Path

TOTAL_QA = 7_000_000
SHARD_SIZE = 50_000
BASE_DIR = Path(__file__).resolve().parent
SHARDS_DIR = BASE_DIR / "qa_shards"
MANIFEST_PATH = BASE_DIR / "qa_manifest.json"
BOT_JS_PATH = BASE_DIR / "bot.js"
H_BOT_JS_PATH = BASE_DIR / "h-bot.js"

TECH_DOMAINS = [
    (
        "distributed-systems",
        "Distributed Systems",
        [
            "consensus protocols (Raft/Paxos)", "leader election timeouts", "split-brain fencing",
            "idempotent write retries", "vector clocks and causality", "consistent hashing rings",
            "quorum read/write tuning", "distributed lock leases", "outbox event delivery",
            "backpressure propagation", "circuit breaker state machines", "clock skew compensation",
        ],
        [
            ("network partitions causing stale reads", "enforce quorum reads or lease checks and reject writes without a valid leader", "simulating packet loss between nodes and verifying read consistency"),
            ("duplicate requests after client retries", "attach idempotency keys and deduplicate within a bounded time window", "replaying identical requests across simulated timeouts"),
            ("cascading timeouts across microservices", "set strict per-hop deadlines, bounded queues, and circuit breakers", "throttling a downstream dependency under load"),
        ],
    ),
    (
        "networking-protocols",
        "Networking & Protocols",
        [
            "TCP congestion control and BBR", "TLS 1.3 session resumption", "HTTP/3 QUIC connection migration",
            "BGP route leak filtering", "DNSSEC chain of trust", "mTLS client certificate rotation",
            "SYN flood mitigation", "NAT traversal and UDP hole punching", "MTU path discovery",
            "VLAN 802.1Q trunking", "reverse proxy keepalive pooling", "IPv6 dual-stack routing",
        ],
        [
            ("packet fragmentation dropping tunnels", "lower tunnel MTU or enable PMTUD and clamp MSS on TCP SYN", "testing large payloads across constrained links"),
            ("handshake latency on repeat connections", "enable TLS session tickets/resumption and persistent connection pools", "measuring connection setup time across repeated requests"),
            ("asymmetric routing breaking stateful firewalls", "align routing paths or track conntrack state consistently across nodes", "inspecting dropped packets and flow tables"),
        ],
    ),
    (
        "c-systems-internals",
        "C & Systems Programming",
        [
            "custom arena allocators", "epoll/kqueue event loops", "atomic memory ordering (acquire/release)",
            "cache-line false sharing", "SIMD vectorization alignment", "POSIX shared memory segments",
            "signal-safe handler design", "ELF symbol visibility", "ring buffer lock-free queues",
            "page cache and mmap tuning", "thread pool work stealing", "file descriptor limits (ulimit)",
        ],
        [
            ("false sharing degrading multi-core throughput", "align hot per-thread counters to 64-byte cache lines or use local accumulators", "benchmarking scaling across increasing thread counts"),
            ("deadlocks from inconsistent lock ordering", "impose a strict global lock hierarchy or use try-lock with backoff", "stress-testing concurrent paths under sanitizers"),
            ("file descriptor exhaustion under load", "close descriptors on all error paths, reuse connections, and raise nofile limits", "monitoring open FD counts during peak connections"),
        ],
    ),
    (
        "linux-kernel-shell",
        "Linux & Shell Engineering",
        [
            "cgroups v2 CPU/memory limits", "namespaces and rootless containers", "systemd unit sandboxing",
            "inotify file watch scaling", "awk/sed/jq stream pipelines", "xargs parallel execution",
            "strace/ltrace syscall tracing", "io_uring asynchronous I/O", "swapiness and OOM killer tuning",
            "SSH multiplexing and agent forwarding", "cron/timer lockfile guards", "udev device rules",
        ],
        [
            ("OOM killer terminating critical processes", "set memory limits/high watermarks, tune OOM score adjustments, and bound buffers", "monitoring memory pressure and kernel OOM logs"),
            ("shell scripts breaking on filenames with spaces", "quote all expansions properly and use null-delimited streams", "testing paths with spaces, newlines, and special characters"),
            ("high CPU steal or run-queue wait", "pin or isolate workloads, check cgroup quotas, and profile hot syscalls", "inspecting load average, run queue, and CPU metrics"),
        ],
    ),
    (
        "databases-storage",
        "Databases & Storage Engines",
        [
            "B-tree vs LSM-tree compaction", "MVCC snapshot isolation", "write-ahead log (WAL) durability",
            "composite index column ordering", "query planner cardinality estimates", "connection pool sizing",
            "deadlock detection and retry", "partition pruning by range/hash", "read replica lag handling",
            "JSONB/GIN indexing trade-offs", "vacuum and bloat reclamation", "point-in-time recovery backups",
        ],
        [
            ("query planner choosing a sequential scan over an index", "update table statistics (ANALYZE), check selectivity, and match predicate types", "inspecting EXPLAIN / EXPLAIN ANALYZE execution plans"),
            ("write amplification slowing LSM storage", "tune compaction strategy, memtable size, and bloom filters", "measuring write throughput and compaction I/O over time"),
            ("replica lag causing read-after-write anomalies", "route critical read-after-write queries to primary or use LSN/token consistency", "measuring replication delay under heavy write bursts"),
        ],
    ),
    (
        "app-security-crypto",
        "Cybersecurity & Cryptography",
        [
            "Argon2id password hashing", "Ed25519 signature verification", "constant-time secret comparison",
            "OAuth 2.1 PKCE token flows", "SSRFs allowlist egress filtering", "SQL/command injection prevention",
            "CSP nonce-based script policy", "JWT algorithm and audience checks", "secrets rotation without downtime",
            "path traversal normalization", "rate limiting and brute-force defense", "supply-chain dependency pinning",
        ],
        [
            ("server-side request forgery via user URLs", "resolve and validate target IPs against private/loopback ranges after DNS lookup", "testing internal/link-local addresses and redirects"),
            ("timing side channels on token/HMAC checks", "use constant-time comparison helpers and avoid early-exit string equality", "verifying verification logic against edge inputs"),
            ("leaked credentials in git history or logs", "redact secrets in log formatters, rotate exposed keys immediately, and scan commits", "auditing log output and repository history"),
        ],
    ),
    (
        "ai-ml-infra",
        "AI & ML Systems",
        [
            "KV-cache memory sizing", "quantization (FP8/INT4) trade-offs", "embedding index HNSW/IVF tuning",
            "token streaming and backpressure", "prompt injection isolation", "retrieval chunking and reranking",
            "batching vs tail latency (TTFT/TPOT)", "deterministic seed and temperature control", "structured JSON output validation",
            "evaluation regression harnesses", "model fallback routing", "context window compression",
        ],
        [
            ("tail latency spikes during concurrent inference", "bound batch sizes, cap max tokens/context, and isolate heavy prompts", "measuring p50/p95/p99 latency under concurrent load"),
            ("invalid structured outputs breaking parsers", "enforce strict schema validation, repair/retry on parse failure, and set explicit types", "fuzzing responses with edge-case payloads"),
            ("stale or noisy retrieval context", "tune chunk boundaries, filter by metadata, and verify relevance before answering", "running benchmark queries with known ground truth"),
        ],
    ),
]

TEMPLATES = [
    (
        "How do you handle {problem} in {topic} ({domain})?",
        "In {domain}, {topic} runs into {problem} when boundaries or state transitions aren't explicitly guarded. Mitigate it by: {fix}. Verify by {verify}.",
    ),
    (
        "What causes {problem} when scaling {topic} in {domain}?",
        "{problem_cap} in {topic} typically emerges under concurrency, resource contention, or unvalidated assumptions. Address it by: {fix}. Confirm by {verify}.",
    ),
    (
        "What is a reliable production fix for {problem} affecting {topic}?",
        "To resolve {problem} in {topic}: {fix}. Validate the behavior by {verify} before rolling out broadly.",
    ),
    (
        "How should engineers diagnose and prevent {problem} in {topic}?",
        "Diagnose {problem} in {topic} by isolating the failure boundary and checking metrics/logs, then prevent it by: {fix}. Test by {verify}.",
    ),
]


def iter_tech_qa(total):
    idx = 1
    n_tpl = len(TEMPLATES)
    while idx <= total:
        for d_idx, (cat, domain_name, topics, scenarios) in enumerate(TECH_DOMAINS):
            for t_idx, topic in enumerate(topics):
                for s_idx, (problem, fix, verify) in enumerate(scenarios):
                    q_tpl, a_tpl = TEMPLATES[(idx + d_idx + t_idx + s_idx) % n_tpl]
                    problem_cap = problem[:1].upper() + problem[1:] if problem else ""
                    q = q_tpl.format(problem=problem, problem_cap=problem_cap, topic=topic, domain=domain_name)
                    a = a_tpl.format(
                        problem=problem,
                        problem_cap=problem_cap,
                        fix=fix,
                        verify=verify,
                        topic=topic,
                        domain=domain_name,
                    )
                    yield {
                        "id": f"tech-{idx:07d}",
                        "category": cat,
                        "domain": domain_name,
                        "topic": topic,
                        "question": f"[{domain_name} | {topic} #{idx}] {q}",
                        "answer": a,
                    }
                    idx += 1
                    if idx > total:
                        return


def check_free_space():
    usage = shutil.disk_usage(BASE_DIR)
    free_gb = usage.free / (1024 ** 3)
    print(f"Free disk space at {BASE_DIR}: {free_gb:.2f} GB")
    if free_gb < 2.5:
        print("Warning: Less than 2.5 GB free. Consider lowering TOTAL_QA for testing first.", file=sys.stderr)


def write_shards_and_manifest(total=TOTAL_QA, shard_size=SHARD_SIZE):
    SHARDS_DIR.mkdir(parents=True, exist_ok=True)
    shard_records = []
    current_shard = []
    shard_num = 1
    start_id = 1

    def flush_shard(items, s_num, s_start):
        if not items:
            return
        filename = f"shard_{s_num:04d}.json"
        out_path = SHARDS_DIR / filename
        categories = sorted({item["category"] for item in items})
        domains = sorted({item["domain"] for item in items})
        payload = {
            "shard": s_num,
            "start_index": s_start,
            "end_index": s_start + len(items) - 1,
            "count": len(items),
            "categories": categories,
            "qa": items,
        }
        out_path.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        shard_records.append({
            "shard": s_num,
            "file": f"qa_shards/{filename}",
            "start_index": s_start,
            "end_index": s_start + len(items) - 1,
            "count": len(items),
            "categories": categories,
            "domains": domains,
        })

    for item in iter_tech_qa(total):
        current_shard.append(item)
        if len(current_shard) >= shard_size:
            flush_shard(current_shard, shard_num, start_id)
            if shard_num % 20 == 0 or shard_num == 1:
                print(f"Wrote qa_shards/shard_{shard_num:04d}.json ({start_id}..{start_id + len(current_shard) - 1})")
            shard_num += 1
            start_id += len(current_shard)
            current_shard = []

    if current_shard:
        flush_shard(current_shard, shard_num, start_id)
        print(f"Wrote qa_shards/shard_{shard_num:04d}.json ({start_id}..{start_id + len(current_shard) - 1})")

    manifest = {
        "name": "eiygent-tech-qa-index",
        "topic": "technology",
        "total_qa": total,
        "shard_size": shard_size,
        "shard_count": len(shard_records),
        "shards": shard_records,
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {MANIFEST_PATH} with {len(shard_records)} shards.")


def write_bot_runners():
    bot_js_code = """const fs = require("fs");
const path = require("path");

class TechShardBot {
  constructor(manifestPath = path.join(__dirname, "qa_manifest.json")) {
    this.manifestPath = manifestPath;
    if (!fs.existsSync(manifestPath)) {
      throw new Error(`Manifest not found: ${manifestPath}`);
    }
    this.manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    this.cache = new Map();
  }

  loadShard(shardMeta) {
    const baseDir = path.dirname(this.manifestPath);
    const fullPath = path.resolve(baseDir, shardMeta.file);
    if (this.cache.has(fullPath)) {
      return this.cache.get(fullPath);
    }
    const parsed = JSON.parse(fs.readFileSync(fullPath, "utf8"));
    const items = Array.isArray(parsed.qa) ? parsed.qa : [];
    this.cache.set(fullPath, items);
    return items;
  }

  search(query, options = {}) {
    const { category = null, limit = 5, maxShards = 15 } = options;
    const terms = String(query || "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length > 1);

    const shards = Array.isArray(this.manifest.shards) ? this.manifest.shards : [];
    const candidates = shards
      .filter((s) => !category || (Array.isArray(s.categories) && s.categories.includes(category)))
      .slice(0, maxShards);

    const matches = [];
    for (const shardMeta of candidates) {
      const items = this.loadShard(shardMeta);
      for (const entry of items) {
        const hay = `${entry.domain} ${entry.topic} ${entry.question} ${entry.answer}`.toLowerCase();
        let score = 0;
        for (const term of terms) {
          if (hay.includes(term)) score += 1;
        }
        if (score > 0) {
          matches.push({ score, entry });
        }
      }
    }

    matches.sort((a, b) => b.score - a.score);
    return matches.slice(0, limit).map((m) => m.entry);
  }
}

if (require.main === module) {
  try {
    const bot = new TechShardBot();
    const q = process.argv.slice(2).join(" ") || "tcp congestion bbr";
    const results = bot.search(q, { limit: 3 });
    console.log(JSON.stringify({ query: q, totalIndexed: bot.manifest.total_qa, results }, null, 2));
  } catch (err) {
    console.error("bot.js error:", err.message);
    process.exit(1);
  }
}

module.exports = { TechShardBot };
"""

    h_bot_js_code = """const path = require("path");
const { TechShardBot } = require(path.join(__dirname, "bot.js"));

class HBot extends TechShardBot {
  ask(prompt, options = {}) {
    const hits = this.search(prompt, options);
    if (!hits.length) {
      return {
        prompt,
        answer: "No matching technology entry found in the checked shards.",
        sourceId: null,
      };
    }
    const top = hits[0];
    return {
      prompt,
      answer: top.answer,
      domain: top.domain,
      topic: top.topic,
      sourceId: top.id,
      alternatives: hits.slice(1).map((h) => ({ id: h.id, question: h.question })),
    };
  }
}

if (require.main === module) {
  try {
    const hBot = new HBot();
    const prompt = process.argv.slice(2).join(" ") || "oom killer linux memory";
    console.log(JSON.stringify(hBot.ask(prompt, { limit: 4 }), null, 2));
  } catch (err) {
    console.error("h-bot.js error:", err.message);
    process.exit(1);
  }
}

module.exports = { HBot };
"""

    BOT_JS_PATH.write_text(bot_js_code, encoding="utf-8")
    H_BOT_JS_PATH.write_text(h_bot_js_code, encoding="utf-8")
    print(f"Wrote {BOT_JS_PATH} and {H_BOT_JS_PATH}.")


def main():
    if sys.version_info < (3, 7):
        print("Python 3.7+ is required.", file=sys.stderr)
        sys.exit(1)
    check_free_space()
    write_shards_and_manifest()
    write_bot_runners()


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Generator failed: {type(exc).__name__}: {exc}", file=sys.stderr)
        sys.exit(1)
