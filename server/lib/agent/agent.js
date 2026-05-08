import { z } from 'zod';

const StepSchema = z.object({
  id: z.number(),
  title: z.string(),
  action: z.enum(['PLAN', 'DESIGN', 'GENERATE_FILES', 'VERIFY', 'NEXT']),
  inputs: z.any().optional(),
  outputExpectation: z.string()
});

export async function buildAgentPlan(task, constraints) {
  // Mode agent: kita tidak menjalankan side-effect, hanya menghasilkan rencana.
  // Implementasi rencana bisa diperkaya dengan model call di tahap berikut.
  const safeConstraints = constraints ? JSON.stringify(constraints) : 'none';

  const steps = [
    {
      id: 1,
      title: 'Klarifikasi output yang dibutuhkan & spesifikasi format file',
      action: 'PLAN',
      inputs: { task, constraints: safeConstraints },
      outputExpectation: 'Rangkuman spesifikasi: mode, stack, struktur folder, dan kontrak API bila ada.'
    },
    {
      id: 2,
      title: 'Desain arsitektur multi-model & routing prompt',
      action: 'DESIGN',
      outputExpectation: 'Desain endpoint /api/chat dan /api/execute serta skema input/output.'
    },
    {
      id: 3,
      title: 'Generate blueprint coding (file list) untuk implementasi',
      action: 'GENERATE_FILES',
      outputExpectation: 'Daftar file lengkap (server + client) dan potongan penting yang dibutuhkan.'
    },
    {
      id: 4,
      title: 'Verifikasi kompatibilitas Replit & run command',
      action: 'VERIFY',
      outputExpectation: 'Checklist: env vars, start script, dan endpoint test via curl.'
    },
    {
      id: 5,
      title: 'Next steps untuk iterasi (refine UI/logic)',
      action: 'NEXT',
      outputExpectation: 'Langkah iterasi: perbaiki prompt, tambahkan streaming, atau tambahkan sandbox eksekusi.'
    }
  ];

  return {
    agent: 'multi-model-web-agent',
    task,
    constraints,
    steps: steps.map((s) => StepSchema.parse(s))
  };
}

export async function runAgentStep(step, task) {
  // Non-side-effect: hanya menghasilkan payload tindakan siap eksekusi.
  return {
    stepId: step.id,
    action: step.action,
    title: step.title,
    performed: 'skipped-runtime-demo',
    output: `Untuk step ini, sistem seharusnya mengeksekusi: ${step.outputExpectation} (task: ${task.slice(0, 120)}...).`
  };
}

