function passed(step, extra = '') {
  const suffix = extra ? ` — ${extra}` : '';
  console.log(`✅ PASSED  ${step}${suffix}`);
}

function failed(step, extra = '') {
  const suffix = extra ? ` — ${extra}` : '';
  console.log(`❌ FAILED  ${step}${suffix}`);
}

async function check(step, run) {
  try {
    const extra = await run();
    passed(step, extra || '');
    return extra;
  } catch (error) {
    failed(step, error.message);
    throw error;
  }
}

module.exports = { passed, failed, check };
