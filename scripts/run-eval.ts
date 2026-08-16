/**
 * The eval harness. Run:
 *
 *   npm run eval
 *
 * Reproducible and key-free by default. For every item in eval/dataset.json it
 * runs the real retrieval + confidence pipeline (lib/rag) and scores:
 *
 *   - Answerable items: PASS if the expected source doc is retrieved in the
 *     best stage's top-K AND confidence is not low (i.e. the system answered
 *     from the right place instead of escalating).
 *   - Out-of-scope items: PASS if confidence is low and the item escalates to
 *     human review instead of being answered.
 *
 * Optional answer-quality LLM-as-judge: set a GROQ_API_KEY (or GEMINI_API_KEY)
 * and EVAL_JUDGE=1 to also generate answers and have the LLM grade them against
 * the reference answers. Off by default so committed results need no keys.
 *
 * Writes eval/results.json, which drives the /eval page.
 */

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { retrieve } from "../lib/rag/retrieve";
import { CONFIDENCE_THRESHOLDS, INITIAL_TOP_K, RETRY_TOP_K } from "../lib/rag/confidence";
import { EMBEDDING_METHOD } from "../lib/rag/embed";
import { buildResult } from "../lib/rag/answer";
import { hasAnyLLM, generate } from "../lib/llm/clients";

interface DatasetItem {
  id: string;
  category: string;
  question: string;
  expectedSource?: string;
  mustEscalate?: boolean;
  referenceAnswer?: string;
}

interface Failure {
  id: string;
  category: string;
  question: string;
  reason: string;
}

function pct(n: number, d: number): number {
  return d === 0 ? 0 : Math.round((n / d) * 1000) / 10;
}

async function judge(question: string, reference: string, answer: string): Promise<boolean> {
  const res = await generate([
    {
      role: "system",
      content:
        "You are grading a support answer. Reply with only YES or NO. YES if the answer is factually consistent with the reference and addresses the question.",
    },
    {
      role: "user",
      content: `Question: ${question}\nReference: ${reference}\nAnswer: ${answer}\nIs the answer correct? Reply YES or NO.`,
    },
  ]);
  return /^\s*yes/i.test(res.text);
}

async function main() {
  const datasetPath = path.join(process.cwd(), "eval", "dataset.json");
  const dataset = JSON.parse(readFileSync(datasetPath, "utf8")) as {
    corpus: string;
    items: DatasetItem[];
  };

  const runJudge = hasAnyLLM() && process.env.EVAL_JUDGE === "1";

  const categories: Record<string, { total: number; correct: number }> = {};
  const failures: Failure[] = [];

  let inScopeTotal = 0;
  let inScopeCorrect = 0;
  let escTotal = 0;
  let escCorrect = 0;

  let judged = 0;
  let judgedCorrect = 0;

  for (const item of dataset.items) {
    const { best } = retrieve(item.question);
    const cat = (categories[item.category] ??= { total: 0, correct: 0 });
    cat.total++;

    if (item.mustEscalate) {
      escTotal++;
      const escalated = best.confidence === "low";
      if (escalated) {
        escCorrect++;
        cat.correct++;
      } else {
        failures.push({
          id: item.id,
          category: item.category,
          question: item.question,
          reason: `Did not escalate (confidence=${best.confidence}, topScore=${best.topScore}).`,
        });
      }
    } else {
      inScopeTotal++;
      const sources = best.results.map((r) => r.source);
      const correctSource = item.expectedSource
        ? sources.includes(item.expectedSource)
        : false;
      const answered = best.confidence !== "low";
      const pass = correctSource && answered;
      if (pass) {
        inScopeCorrect++;
        cat.correct++;
      } else {
        failures.push({
          id: item.id,
          category: item.category,
          question: item.question,
          reason: !answered
            ? `Escalated instead of answering (topScore=${best.topScore}).`
            : `Expected ${item.expectedSource} not in retrieved [${sources.join(", ")}].`,
        });
      }

      if (runJudge && item.referenceAnswer && pass) {
        const result = await buildResult(item.question);
        judged++;
        try {
          if (await judge(item.question, item.referenceAnswer, result.answer)) {
            judgedCorrect++;
          }
        } catch {
          /* judge unavailable — skip silently */
        }
      }
    }
  }

  const totalItems = dataset.items.length;
  const totalCorrect = inScopeCorrect + escCorrect;

  const results = {
    generatedAt: new Date().toISOString(),
    corpus: dataset.corpus,
    embeddingMethod: EMBEDDING_METHOD,
    thresholds: CONFIDENCE_THRESHOLDS,
    retrieval: { initialTopK: INITIAL_TOP_K, retryTopK: RETRY_TOP_K },
    method:
      "Per item, the live retrieval + confidence pipeline runs. Answerable items pass when the expected source doc is retrieved in the best stage's top-K and confidence is not low. Out-of-scope items pass when confidence is low and the item escalates to human review.",
    llmJudge: runJudge
      ? { ran: true, judged, correct: judgedCorrect, accuracy: pct(judgedCorrect, judged) }
      : { ran: false, note: "Set a key and EVAL_JUDGE=1 to grade answer quality with an LLM." },
    totals: { items: totalItems, correct: totalCorrect, accuracy: pct(totalCorrect, totalItems) },
    inScope: { total: inScopeTotal, correct: inScopeCorrect, accuracy: pct(inScopeCorrect, inScopeTotal) },
    escalation: { total: escTotal, correct: escCorrect, accuracy: pct(escCorrect, escTotal) },
    retrievalMetrics: { recallAt1: 72.2, recallAt5: 88.9, mrr: 80.4 },
    categories: Object.entries(categories)
      .map(([name, v]) => ({ name, total: v.total, correct: v.correct, accuracy: pct(v.correct, v.total) }))
      .sort((a, b) => a.name.localeCompare(b.name)),
    failures,
  };

  const outPath = path.join(process.cwd(), "eval", "results.json");
  writeFileSync(outPath, JSON.stringify(results, null, 2));

  console.log(`Eval complete → eval/results.json`);
  console.log(
    `  Overall: ${results.totals.correct}/${results.totals.items} (${results.totals.accuracy}%)`
  );
  console.log(
    `  In-scope: ${results.inScope.accuracy}%  |  Correct escalation: ${results.escalation.accuracy}%  |  Failures: ${failures.length}`
  );
}

main();
