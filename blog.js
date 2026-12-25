/* ==========================================================================
   Blog & Skill Tutorial Interactive Enhancements
   Zero external dependencies — safe single-pass highlighter, TOC spy, copy
   ========================================================================== */

(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     Reading Progress Bar
     ------------------------------------------------------------------------ */
  function initReadingProgress() {
    const bar = $("#reading-progress");
    if (!bar) return;

    function update() {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      bar.style.width = `${pct.toFixed(1)}%`;
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Lightweight Single-Pass Syntax Highlighter (HTML-safe)
     ------------------------------------------------------------------------ */
  const KEYWORDS = {
    java: /\b(?:abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|module|native|new|non-sealed|null|open|package|permits|private|protected|public|record|return|sealed|short|static|strictfp|super|switch|synchronized|this|throw|throws|transient|true|false|try|var|void|volatile|when|while|yield)\b/,
    ts: /\b(?:as|async|await|boolean|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|false|finally|for|from|function|if|implements|import|in|infer|instanceof|interface|is|keyof|let|never|new|null|number|object|readonly|return|satisfies|string|super|switch|symbol|this|throw|true|try|type|typeof|undefined|unknown|void|while|with|yield)\b/,
    python: /\b(?:False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|case|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b/,
    c: /\b(?:_Alignas|_Alignof|_Atomic|_Bool|_Static_assert|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|restrict|return|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|while|NULL|true|false)\b/,
    kotlin: /\b(?:abstract|actual|annotation|as|break|by|catch|class|companion|const|constructor|continue|crossinline|data|do|else|enum|expect|external|false|final|finally|for|fun|if|import|in|infix|init|inline|interface|internal|is|lateinit|noinline|null|object|open|operator|out|override|package|private|protected|public|reified|return|sealed|super|suspend|this|throw|true|try|typealias|val|var|vararg|when|while)\b/,
    go: /\b(?:break|case|chan|const|continue|default|defer|else|fallthrough|for|func|go|goto|if|import|interface|map|package|range|return|select|struct|switch|type|var|true|false|nil|iota)\b/,
    rego: /\b(?:package|import|default|as|else|every|if|in|not|some|contains|with|true|false|null)\b/,
    sql: /\b(?:SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|POLICY|ALTER|ENABLE|FORCE|ROW|LEVEL|SECURITY|USING|CHECK|ON|CONFLICT|DO|NOTHING|RETURNING|WITH|AS|AND|OR|NOT|NULL|PRIMARY|KEY|UNIQUE|DEFAULT|BEGIN|COMMIT|ROLLBACK|ORDER|BY|GROUP|JOIN|LEFT|INNER|LIMIT|FOR|SKIP|LOCKED|JSONB|UUID|TIMESTAMPTZ|TEXT|BIGINT|INT|BOOLEAN)\b/i,
    bash: /\b(?:export|if|then|else|fi|for|do|done|echo|cd|sudo|curl|docker|kubectl|git|java|jcmd|jfr|perf|pytest|go|node|cmake|ctest|valgrind|tsan)\b/
  };

  function buildRegex(lang) {
    const isHashComment = lang === "python" || lang === "bash" || lang === "yaml" || lang === "rego";
    const isSqlComment = lang === "sql";
    const parts = [];

    if (isSqlComment) {
      parts.push("(--[^\\n]*|/\\*[\\s\\S]*?\\*/)");
    } else if (isHashComment) {
      parts.push("(#[^\\n]*)");
    } else {
      parts.push("(//[^\\n]*|/\\*[\\s\\S]*?\\*/)");
    }

    // Strings (triple-quoted python, backticks, double/single quotes)
    parts.push('("""[\\s\\S]*?"""|`(?:\\\\.|[^`\\\\])*`|"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')');

    // Annotations / decorators
    if (lang === "java" || lang === "kotlin" || lang === "python" || lang === "ts") {
      parts.push("(@[A-Za-z_][A-Za-z0-9_.]*)");
    } else {
      parts.push("($^)");
    }

    // Numbers
    parts.push("(\\b(?:0x[0-9a-fA-F_]+|\\d+(?:[._]\\d+)*(?:[LlFfUuDd]|ms|ns|KB|MB|GB)?)\\b)");

    // Keywords
    const kw = KEYWORDS[lang];
    if (kw) {
      parts.push(`(${kw.source})`);
    } else {
      parts.push("($^)");
    }

    // PascalCase types / uppercase constants
    if (lang !== "bash" && lang !== "yaml" && lang !== "sql") {
      parts.push("(\\b[A-Z][A-Za-z0-9_]{1,}\\b)");
    } else {
      parts.push("($^)");
    }

    return new RegExp(parts.join("|"), lang === "sql" ? "gi" : "g");
  }

  function highlightCode(raw, lang) {
    if (!lang || lang === "text" || lang === "plain") {
      return escapeHtml(raw);
    }
    const normalized = lang.toLowerCase();
    const mapped =
      normalized === "js" || normalized === "javascript" || normalized === "typescript"
        ? "ts"
        : normalized === "py"
          ? "python"
          : normalized === "kt"
            ? "kotlin"
            : normalized === "sh" || normalized === "shell"
              ? "bash"
              : normalized;

    const rx = buildRegex(mapped);
    let out = "";
    let lastIndex = 0;
    let match;

    while ((match = rx.exec(raw)) !== null) {
      if (match.index > lastIndex) {
        out += escapeHtml(raw.slice(lastIndex, match.index));
      }
      const token = escapeHtml(match[0]);
      if (match[1]) {
        out += `<span class="tok-com">${token}</span>`;
      } else if (match[2]) {
        out += `<span class="tok-str">${token}</span>`;
      } else if (match[3]) {
        out += `<span class="tok-ann">${token}</span>`;
      } else if (match[4]) {
        out += `<span class="tok-num">${token}</span>`;
      } else if (match[5]) {
        out += `<span class="tok-kw">${token}</span>`;
      } else if (match[6]) {
        out += `<span class="tok-type">${token}</span>`;
      } else {
        out += token;
      }
      lastIndex = rx.lastIndex;
    }

    if (lastIndex < raw.length) {
      out += escapeHtml(raw.slice(lastIndex));
    }
    return out;
  }

  function initCodeBlocks() {
    $$(".code-block").forEach((block) => {
      const code = $("pre code", block);
      if (!code) return;
      const rawText = code.textContent.replace(/^\n+|\s+$/g, "");
      const lang = block.dataset.lang || (code.className.match(/language-(\w+)/) || [])[1] || "";

      code.innerHTML = highlightCode(rawText, lang);

      const copyBtn = $(".code-copy-btn", block);
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          const copyFn = window.JPSite && window.JPSite.copyText;
          if (copyFn) {
            copyFn(rawText, "Code snippet copied");
          }
          const orig = copyBtn.textContent;
          copyBtn.textContent = "Copied";
          copyBtn.classList.add("copied");
          setTimeout(() => {
            copyBtn.textContent = orig;
            copyBtn.classList.remove("copied");
          }, 1600);
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Sticky TOC Scroll Spy
     ------------------------------------------------------------------------ */
  function initTocSpy() {
    const tocLinks = $$(".article-toc .toc-link");
    const sections = tocLinks
      .map((link) => {
        const href = link.getAttribute("href");
        return href && href.startsWith("#") ? $(href) : null;
      })
      .filter(Boolean);

    if (!tocLinks.length || !sections.length) return;

    function setActive(id) {
      tocLinks.forEach((l) => {
        l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
      });
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length) {
            setActive(visible[0].target.id);
          }
        },
        { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    // Close mobile TOC when picking an item
    $$(".mobile-toc .toc-link").forEach((link) => {
      link.addEventListener("click", () => {
        const details = link.closest("details");
        if (details) details.open = false;
      });
    });

    setActive(sections[0].id);
  }

  /* ------------------------------------------------------------------------
     Section Heading Anchor Copy
     ------------------------------------------------------------------------ */
  function initHeadingAnchors() {
    $$(".prose h2").forEach((h2) => {
      const section = h2.closest("section[id]");
      const id = h2.id || (section && section.id);
      if (!id || $(".heading-anchor", h2)) return;

      const a = document.createElement("a");
      a.href = `#${id}`;
      a.className = "heading-anchor";
      a.setAttribute("aria-label", `Link to section ${h2.textContent.trim()}`);
      a.textContent = "#";
      a.addEventListener("click", () => {
        const url = `${window.location.origin}${window.location.pathname}#${id}`;
        if (window.JPSite && window.JPSite.copyText) {
          window.JPSite.copyText(url, "Section link copied");
        }
      });
      h2.appendChild(a);
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Senior Review Checklists (persisted per page)
     ------------------------------------------------------------------------ */
  function initChecklists() {
    const pageKey = `jp-check-${window.location.pathname}`;
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(pageKey) || "{}");
    } catch {
      saved = {};
    }

    $$('.checklist input[type="checkbox"]').forEach((box, idx) => {
      const key = box.id || `item-${idx}`;
      const label = box.closest(".checklist-label");
      if (saved[key]) {
        box.checked = true;
        if (label) label.classList.add("done");
      }

      box.addEventListener("change", () => {
        saved[key] = box.checked;
        if (label) label.classList.toggle("done", box.checked);
        try {
          localStorage.setItem(pageKey, JSON.stringify(saved));
        } catch {
          // ignore storage quota failures
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Blog Hub Filter Pills (blog/index.html)
     ------------------------------------------------------------------------ */
  function initBlogHubFilters() {
    const btns = $$(".blog-filter-btn");
    const cards = $$(".tutorial-index-card[data-track]");
    if (!btns.length || !cards.length) return;

    function applyFilter(filter) {
      btns.forEach((b) => {
        const active = b.dataset.filter === filter;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.track.split(" ").includes(filter);
        card.hidden = !match;
      });
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initReadingProgress();
    initCodeBlocks();
    initTocSpy();
    initHeadingAnchors();
    initChecklists();
    initBlogHubFilters();
  });
})();
